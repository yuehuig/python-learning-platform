## 1. 架构设计
```mermaid
flowchart TD
    Frontend[前端 React] --> Backend[后端 Express]
    Backend --> Database[数据库 Supabase]
    Backend --> External[外部服务]
    External --> Python[Python 代码执行服务]
```

## 2. 技术描述
- 前端：React@18 + TypeScript + Tailwind CSS@3 + Vite
- 初始化工具：vite-init
- 后端：Express@4 + TypeScript
- 数据库：Supabase (PostgreSQL)
- 外部服务：Python 代码执行服务

## 3. 路由定义
| 路由 | 用途 |
|-------|---------|
| / | 首页 |
| /courses | 课程列表页 |
| /courses/:id | 课程详情页 |
| /learn/:courseId/:lessonId | 学习页面 |
| /profile | 个人中心 |
| /login | 登录页 |
| /register | 注册页 |

## 4. API 定义
### 4.1 认证相关
- POST /api/auth/register - 用户注册
- POST /api/auth/login - 用户登录
- POST /api/auth/logout - 用户登出
- GET /api/auth/me - 获取当前用户信息

### 4.2 课程相关
- GET /api/courses - 获取课程列表
- GET /api/courses/:id - 获取课程详情
- GET /api/courses/:id/lessons - 获取课程章节列表

### 4.3 学习相关
- GET /api/lessons/:id - 获取章节详情
- POST /api/exercises/submit - 提交练习
- GET /api/exercises/:id - 获取练习详情

### 4.4 进度相关
- GET /api/progress - 获取学习进度
- POST /api/progress - 更新学习进度

### 4.5 成就相关
- GET /api/achievements - 获取用户成就

## 5. 服务器架构图
```mermaid
flowchart TD
    Controller[控制器层] --> Service[服务层]
    Service --> Repository[数据访问层]
    Repository --> Database[数据库]
    Service --> External[外部服务]
```

## 6. 数据模型
### 6.1 数据模型定义
```mermaid
erDiagram
    USERS ||--o{ PROGRESS : has
    USERS ||--o{ ACHIEVEMENTS : has
    COURSES ||--o{ LESSONS : contains
    LESSONS ||--o{ EXERCISES : contains
    PROGRESS ||--o{ LESSONS : tracks
    PROGRESS ||--o{ EXERCISES : tracks
```

### 6.2 数据定义语言
#### 用户表 (users)
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON users TO anon;
GRANT ALL PRIVILEGES ON users TO authenticated;
```

#### 课程表 (courses)
```sql
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  level VARCHAR(50) NOT NULL, -- beginner, intermediate, advanced
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON courses TO anon;
GRANT ALL PRIVILEGES ON courses TO authenticated;
```

#### 章节表 (lessons)
```sql
CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  order_index INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON lessons TO anon;
GRANT ALL PRIVILEGES ON lessons TO authenticated;
```

#### 练习表 (exercises)
```sql
CREATE TABLE exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id UUID REFERENCES lessons(id),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  difficulty VARCHAR(50) NOT NULL, -- easy, medium, hard
  solution TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON exercises TO anon;
GRANT ALL PRIVILEGES ON exercises TO authenticated;
```

#### 进度表 (progress)
```sql
CREATE TABLE progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  lesson_id UUID REFERENCES lessons(id),
  completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON progress TO authenticated;
GRANT ALL PRIVILEGES ON progress TO authenticated;
```

#### 练习提交表 (exercise_submissions)
```sql
CREATE TABLE exercise_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  exercise_id UUID REFERENCES exercises(id),
  code TEXT NOT NULL,
  passed BOOLEAN DEFAULT FALSE,
  feedback TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON exercise_submissions TO authenticated;
GRANT ALL PRIVILEGES ON exercise_submissions TO authenticated;
```

#### 成就表 (achievements)
```sql
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  icon VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON achievements TO anon;
GRANT ALL PRIVILEGES ON achievements TO authenticated;
```

#### 用户成就表 (user_achievements)
```sql
CREATE TABLE user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  achievement_id UUID REFERENCES achievements(id),
  earned_at TIMESTAMP DEFAULT NOW()
);

GRANT SELECT ON user_achievements TO authenticated;
GRANT ALL PRIVILEGES ON user_achievements TO authenticated;
```