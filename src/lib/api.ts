// ============================================================
// API 客户端 — 与 Cloudflare Workers 后端通信
// ============================================================

// 部署到同域名时留空，本地开发时用 localhost
const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8787';

interface ApiUser {
  id: number;
  username: string;
}

// ============ Token 管理 ============

function getToken(): string | null {
  return localStorage.getItem('fitness-token');
}

function setToken(token: string): void {
  localStorage.setItem('fitness-token', token);
}

function removeToken(): void {
  localStorage.removeItem('fitness-token');
}

function getUser(): ApiUser | null {
  const raw = localStorage.getItem('fitness-user');
  return raw ? JSON.parse(raw) : null;
}

function setUser(user: ApiUser): void {
  localStorage.setItem('fitness-user', JSON.stringify(user));
}

function removeUser(): void {
  localStorage.removeItem('fitness-user');
}

// ============ 通用请求 ============

async function request<T>(
  path: string,
  options: {
    method?: string;
    body?: any;
    params?: Record<string, string>;
    auth?: boolean;
  } = {}
): Promise<T> {
  const { method = 'GET', body, params, auth = true } = options;

  let url = `${API_BASE}${path}`;
  if (params) {
    const sp = new URLSearchParams(params);
    url += `?${sp.toString()}`;
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (auth) {
    const token = getToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || '请求失败');
  }

  return data as T;
}

// ============ 认证 ============

export async function login(username: string, password: string) {
  const data = await request<{ token: string; user: ApiUser }>('/api/auth/login', {
    method: 'POST',
    body: { username, password },
    auth: false,
  });
  setToken(data.token);
  setUser(data.user);
  return data.user;
}

export async function register(username: string, password: string) {
  const data = await request<{ token: string; user: ApiUser }>('/api/auth/register', {
    method: 'POST',
    body: { username, password },
    auth: false,
  });
  setToken(data.token);
  setUser(data.user);
  return data.user;
}

export function logout() {
  removeToken();
  removeUser();
}

export function getCurrentUser(): ApiUser | null {
  return getToken() ? getUser() : null;
}

export function isLoggedIn(): boolean {
  return !!getToken();
}

// ============ 运动记录 ============

export interface ExerciseData {
  date: string;
  exercises: Array<{
    id: string;
    name: string;
    sets: Array<{ id: string; reps: number; weight: number }>;
    note?: string;
  }>;
  duration?: number;
}

export async function getExercise(date: string): Promise<ExerciseData> {
  return request<ExerciseData>('/api/exercise', {
    params: { date },
  });
}

export async function saveExercise(
  date: string,
  exercises: ExerciseData['exercises'],
  duration?: number
): Promise<void> {
  await request('/api/exercise', {
    method: 'PUT',
    body: { date, exercises, duration },
  });
}

// ============ 饮食记录 ============

export interface MealData {
  date: string;
  meals: Array<{
    id: string;
    type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
    foods: Array<{
      id: string;
      name: string;
      calories: number;
      protein?: number;
      carbs?: number;
      fat?: number;
      amount: number;
      unit: string;
    }>;
  }>;
}

export async function getDiet(date: string): Promise<MealData> {
  return request<MealData>('/api/diet', {
    params: { date },
  });
}

export async function saveDiet(date: string, meals: MealData['meals']): Promise<void> {
  await request('/api/diet', {
    method: 'PUT',
    body: { date, meals },
  });
}
