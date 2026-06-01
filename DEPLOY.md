# 🚀 部署指南（全部免费，国内可用）

## 前置条件

- ✅ Cloudflare 账号已注册
- ✅ 电脑已安装 Node.js
- wrangler 已全局安装（`npm install -g wrangler`）

---

## 第一步：登录 Cloudflare

```bash
wrangler login
```

浏览器会自动打开 Cloudflare 授权页面，点击 Allow 即可。

---

## 第二步：创建 D1 数据库

```bash
cd workers
wrangler d1 create fitness-db
```

运行后会输出类似：
```
[[d1_databases]]
binding = "DB"
database_name = "fitness-db"
database_id = "abcd1234-5678-efgh-ijkl-mnopqrstuvwx"
```

**复制 database_id**，然后执行以下操作：

```bash
# 替换 wrangler.toml 中的 database_id
# Mac/Linux:
sed -i '' 's/PLACEHOLDER/你的database_id/' wrangler.toml

# 或者直接编辑 wrangler.toml，把 PLACEHOLDER 替换为你的 database_id
```

---

## 第三步：初始化数据库表

```bash
wrangler d1 execute fitness-db --file=schema.sql
```

---

## 第四步：部署后端 API

```bash
wrangler deploy
```

部署成功后会输出 Worker URL，类似：
```
https://fitness-tracker-api.你的用户名.workers.dev
```

**记下这个 URL！**

---

## 第五步：设置 JWT 密钥

```bash
# 生成随机密钥并设置为 Worker 环境变量
echo "JWT_SECRET: $(openssl rand -hex 32)" | wrangler secret bulk
```

> 如果 openssl 不可用，手动执行：
> ```bash
> wrangler secret put JWT_SECRET
> ```
> 然后输入一个随机字符串（越长越好）。

---

## 第六步：部署前端到 Cloudflare Pages

```bash
# 回到项目根目录
cd ..

# 编辑 .env 文件，把 API URL 替换为第四步得到的 Worker URL
# VITE_API_URL=https://fitness-tracker-api.你的用户名.workers.dev

# 构建前端
npm run build

# 部署到 Cloudflare Pages
wrangler pages deploy dist --project-name=fitness-tracker
```

部署后会输出前端访问地址：
```
https://fitness-tracker.你的用户名.pages.dev
```

---

## 第七步：验证

1. 打开前端地址
2. 点击「注册」，创建账号
3. 登录后测试运动和饮食记录功能
4. 把链接发给朋友，各自注册使用

---

## 后续更新

修改代码后重新部署：

```bash
# 更新后端
cd workers && wrangler deploy && cd ..

# 更新前端
npm run build && wrangler pages deploy dist --project-name=fitness-tracker
```

---

## 费用说明

| 服务 | 免费额度 | 够用吗 |
|------|---------|--------|
| Workers | 10万次请求/天 | ✅ 几个人用完全够 |
| D1 数据库 | 500万行读取/天，5GB存储 | ✅ 用不完 |
| Pages | 无限请求+带宽 | ✅ 永久免费 |
