-- 1. Users table (Base table for all roles)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    status VARCHAR(20) DEFAULT 'Active', -- can be overridden by role tables
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. ENUMs for role and status
CREATE TYPE role_enum AS ENUM ('SuperAdmin','Admin','Editor','Moderator','Author');
CREATE TYPE status_enum AS ENUM ('Active','Suspended');

-- 3. SuperAdmin Table
CREATE TABLE super_admins (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    role role_enum NOT NULL DEFAULT 'SuperAdmin',
    assigned_section VARCHAR(100) DEFAULT NULL,
    permissions JSONB DEFAULT NULL,
    status status_enum DEFAULT 'Active',
    last_login TIMESTAMP DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Admins Table
CREATE TABLE admins (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    assigned_section VARCHAR(100) DEFAULT NULL,
    permissions JSONB DEFAULT NULL,
    status status_enum DEFAULT 'Active',
    last_login TIMESTAMP DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Authors Table
CREATE TABLE authors (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    bio TEXT DEFAULT NULL,
    profile_image VARCHAR(255) DEFAULT NULL,
    can_publish BOOLEAN DEFAULT TRUE,
    can_edit_own_posts BOOLEAN DEFAULT TRUE,
    can_delete_own_posts BOOLEAN DEFAULT FALSE,
    status status_enum DEFAULT 'Active',
    last_login TIMESTAMP DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. Editors Table
CREATE TABLE editors (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    assigned_section VARCHAR(100) DEFAULT NULL,
    can_publish BOOLEAN DEFAULT TRUE,
    can_edit_posts BOOLEAN DEFAULT TRUE,
    can_delete_posts BOOLEAN DEFAULT FALSE,
    can_approve_comments BOOLEAN DEFAULT TRUE,
    status status_enum DEFAULT 'Active',
    last_login TIMESTAMP DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Moderators Table
CREATE TABLE moderators (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    assigned_section VARCHAR(100) DEFAULT NULL,
    can_moderate_comments BOOLEAN DEFAULT TRUE,
    can_moderate_threads BOOLEAN DEFAULT TRUE,
    can_suspend_users BOOLEAN DEFAULT FALSE,
    can_handle_reports BOOLEAN DEFAULT TRUE,
    status status_enum DEFAULT 'Active',
    last_login TIMESTAMP DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
