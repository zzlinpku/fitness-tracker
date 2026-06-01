// ============================================================
// 健身记录 API + 前端 SPA — Cloudflare Workers + D1 + Assets
// ============================================================

interface Env {
  DB: D1Database;
  JWT_SECRET: string;
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

interface User {
  id: number;
  username: string;
}

// ============================================================
// 密码哈希
// ============================================================
async function hashPassword(password: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password + secret);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

// ============================================================
// JWT
// ============================================================
function base64url(str: string): string {
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

async function createToken(payload: object, secret: string): Promise<string> {
  const header = { alg: 'HS256', typ: 'JWT' };
  const now = Math.floor(Date.now() / 1000);
  const body = { ...payload, iat: now, exp: now + 30 * 24 * 3600 };

  const headerB64 = base64url(JSON.stringify(header));
  const bodyB64 = base64url(JSON.stringify(body));
  const data = headerB64 + '.' + bodyB64;

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw', encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(data));
  const sigB64 = base64url(String.fromCharCode(...new Uint8Array(sig)));

  return data + '.' + sigB64;
}

async function verifyToken(token: string, secret: string): Promise<User | null> {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const data = parts[0] + '.' + parts[1];
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw', encoder.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']
    );
    const sigB64 = parts[2].replace(/-/g, '+').replace(/_/g, '/');
    const sig = Uint8Array.from(atob(sigB64), (c) => c.charCodeAt(0));
    const valid = await crypto.subtle.verify('HMAC', key, sig, encoder.encode(data));
    if (!valid) return null;
    const bodyB64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(bodyB64));
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    return { id: payload.id, username: payload.username };
  } catch {
    return null;
  }
}

// ============================================================
// 鉴权
// ============================================================
async function authenticate(request: Request, env: Env): Promise<User | null> {
  const auth = request.headers.get('Authorization');
  if (!auth || !auth.startsWith('Bearer ')) return null;
  return verifyToken(auth.slice(7), env.JWT_SECRET);
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Content-Type': 'application/json',
};

// ============================================================
// API 路由处理
// ============================================================
async function handleApi(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method;

  if (method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  // ========== 注册 ==========
  if (path === '/api/auth/register' && method === 'POST') {
    try {
      const { username, password } = await request.json() as { username: string; password: string };
      if (!username || !password || password.length < 6) {
        return Response.json({ error: '用户名不能为空，密码至少6位' }, { status: 400, headers: corsHeaders });
      }
      const pwdHash = await hashPassword(password, env.JWT_SECRET);
      await env.DB.prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)')
        .bind(username, pwdHash).run();
      const user = await env.DB.prepare('SELECT id, username FROM users WHERE username = ?')
        .bind(username).first<{ id: number; username: string }>();
      if (!user) throw new Error('注册失败');
      const token = await createToken(user, env.JWT_SECRET);
      return Response.json({ token, user }, { headers: corsHeaders });
    } catch (err: any) {
      if (err.message?.includes('UNIQUE')) {
        return Response.json({ error: '用户名已被占用' }, { status: 409, headers: corsHeaders });
      }
      return Response.json({ error: '注册失败' }, { status: 500, headers: corsHeaders });
    }
  }

  // ========== 登录 ==========
  if (path === '/api/auth/login' && method === 'POST') {
    try {
      const { username, password } = await request.json() as { username: string; password: string };
      if (!username || !password) {
        return Response.json({ error: '请输入用户名和密码' }, { status: 400, headers: corsHeaders });
      }
      const user = await env.DB.prepare('SELECT id, username, password_hash FROM users WHERE username = ?')
        .bind(username).first<{ id: number; username: string; password_hash: string }>();
      if (!user) return Response.json({ error: '用户名或密码错误' }, { status: 401, headers: corsHeaders });
      const pwdHash = await hashPassword(password, env.JWT_SECRET);
      if (pwdHash !== user.password_hash) {
        return Response.json({ error: '用户名或密码错误' }, { status: 401, headers: corsHeaders });
      }
      const token = await createToken({ id: user.id, username: user.username }, env.JWT_SECRET);
      return Response.json({ token, user: { id: user.id, username: user.username } }, { headers: corsHeaders });
    } catch {
      return Response.json({ error: '登录失败' }, { status: 500, headers: corsHeaders });
    }
  }

  // ========== 以下接口需要登录 ==========
  const user = await authenticate(request, env);
  if (!user) {
    return Response.json({ error: '请先登录' }, { status: 401, headers: corsHeaders });
  }

  // ========== 获取运动记录 ==========
  if (path === '/api/exercise' && method === 'GET') {
    const date = url.searchParams.get('date');
    if (!date) return Response.json({ error: '缺少 date 参数' }, { status: 400, headers: corsHeaders });
    const record = await env.DB.prepare('SELECT exercises, duration FROM exercise_records WHERE user_id = ? AND date = ?')
      .bind(user.id, date).first<{ exercises: string; duration: number }>();
    return Response.json({
      date,
      exercises: record ? JSON.parse(record.exercises) : [],
      duration: record?.duration || 0,
    }, { headers: corsHeaders });
  }

  // ========== 保存运动记录 ==========
  if (path === '/api/exercise' && method === 'PUT') {
    try {
      const { date, exercises, duration } = await request.json() as { date: string; exercises: any[]; duration?: number };
      if (!date) return Response.json({ error: '缺少 date' }, { status: 400, headers: corsHeaders });
      await env.DB.prepare(
        `INSERT INTO exercise_records (user_id, date, exercises, duration) VALUES (?, ?, ?, ?)
         ON CONFLICT(user_id, date) DO UPDATE SET exercises = excluded.exercises, duration = excluded.duration`
      ).bind(user.id, date, JSON.stringify(exercises), duration || 0).run();
      return Response.json({ success: true }, { headers: corsHeaders });
    } catch {
      return Response.json({ error: '保存失败' }, { status: 500, headers: corsHeaders });
    }
  }

  // ========== 获取饮食记录 ==========
  if (path === '/api/diet' && method === 'GET') {
    const date = url.searchParams.get('date');
    if (!date) return Response.json({ error: '缺少 date 参数' }, { status: 400, headers: corsHeaders });
    const record = await env.DB.prepare('SELECT meals FROM diet_records WHERE user_id = ? AND date = ?')
      .bind(user.id, date).first<{ meals: string }>();
    return Response.json({ date, meals: record ? JSON.parse(record.meals) : [] }, { headers: corsHeaders });
  }

  // ========== 保存饮食记录 ==========
  if (path === '/api/diet' && method === 'PUT') {
    try {
      const { date, meals } = await request.json() as { date: string; meals: any[] };
      if (!date) return Response.json({ error: '缺少 date' }, { status: 400, headers: corsHeaders });
      await env.DB.prepare(
        `INSERT INTO diet_records (user_id, date, meals) VALUES (?, ?, ?)
         ON CONFLICT(user_id, date) DO UPDATE SET meals = excluded.meals`
      ).bind(user.id, date, JSON.stringify(meals)).run();
      return Response.json({ success: true }, { headers: corsHeaders });
    } catch {
      return Response.json({ error: '保存失败' }, { status: 500, headers: corsHeaders });
    }
  }

  return Response.json({ error: 'Not Found' }, { status: 404, headers: corsHeaders });
}

// ============================================================
// 主入口：API 走 Worker 逻辑，其他走静态资源（SPA）
// ============================================================
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // API 请求走 Worker 逻辑
    if (url.pathname.startsWith('/api/')) {
      try {
        return await handleApi(request, env);
      } catch {
        return Response.json({ error: '服务器错误' }, { status: 500, headers: corsHeaders });
      }
    }

    // 非 API 请求走静态资源（前端 SPA）
    try {
      const response = await env.ASSETS.fetch(request);
      // 如果返回 404，返回 index.html（SPA 路由）
      if (response.status === 404) {
        const indexUrl = new URL(request.url);
        indexUrl.pathname = '/index.html';
        return env.ASSETS.fetch(new Request(indexUrl, request));
      }
      return response;
    } catch {
      return new Response('Not Found', { status: 404 });
    }
  },
};
