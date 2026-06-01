-- 用户表
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now'))
);

-- 运动记录表
CREATE TABLE IF NOT EXISTS exercise_records (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  date TEXT NOT NULL,
  exercises TEXT NOT NULL DEFAULT '[]',
  duration INTEGER DEFAULT 0,
  UNIQUE(user_id, date),
  FOREIGN KEY(user_id) REFERENCES users(id)
);

-- 饮食记录表
CREATE TABLE IF NOT EXISTS diet_records (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  date TEXT NOT NULL,
  meals TEXT NOT NULL DEFAULT '[]',
  UNIQUE(user_id, date),
  FOREIGN KEY(user_id) REFERENCES users(id)
);
