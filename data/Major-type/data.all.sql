-- 1. Users table (Base table for all roles)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    status VARCHAR(20) DEFAULT 'Active',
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

-- 8. Create ENUM type for major_type
    CREATE TYPE major_type_enum AS ENUM (
        'data_science',
        'machine_learning',
        'information_technology',
        'network',
        'software_engineering',
        'student'
    );

    -- 9. Categories Table (Renamed to avoid conflict with later categories table)
    CREATE TABLE resource_categories (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL UNIQUE,
        major_type major_type_enum NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

-- 10. Tools
CREATE TABLE tools (
    id SERIAL PRIMARY KEY,
    category_id INT REFERENCES resource_categories(id) ON DELETE SET NULL,
    image VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    version VARCHAR(50) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 11. Text Learning
CREATE TABLE text_learning (
    id SERIAL PRIMARY KEY,
    category_id INT REFERENCES resource_categories(id) ON DELETE SET NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 12. Programming Code
CREATE TABLE programming_code (
    id SERIAL PRIMARY KEY,
    category_id INT REFERENCES resource_categories(id) ON DELETE SET NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 13. Documentation
CREATE TABLE documentation (
    id SERIAL PRIMARY KEY,
    category_id INT REFERENCES resource_categories(id) ON DELETE SET NULL,
    title VARCHAR(150) NOT NULL,
    content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 14. School Studying
CREATE TABLE school_studying (
    id SERIAL PRIMARY KEY,
    category_id INT REFERENCES resource_categories(id) ON DELETE SET NULL,
    image VARCHAR(255) NOT NULL,
    name_school VARCHAR(100) NOT NULL,
    link_website VARCHAR(255),
    location VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 15. Scholarship
CREATE TABLE scholarship (
    id SERIAL PRIMARY KEY,
    category_id INT REFERENCES resource_categories(id) ON DELETE SET NULL,
    name VARCHAR(150) NOT NULL,
    provider VARCHAR(100) NOT NULL,
    eligibility_criteria TEXT,
    application_deadline DATE,
    link_application VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 16. Members Table
CREATE TYPE member_status_enum AS ENUM ('Active','Suspended');

CREATE TABLE members (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    status member_status_enum DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 17. Course related ENUMs

CREATE TYPE course_status_enum AS ENUM ('Active','Inactive','Completed');
-- 18. Courses
CREATE TABLE courses (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    member_id INT REFERENCES members(id) ON DELETE CASCADE,
    duration VARCHAR(50),
    start_date DATE,
    end_date DATE,
    status course_status_enum DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TYPE material_type_enum AS ENUM ('Document','Video','Slide','Other');
-- 19. Course Materials
CREATE TABLE course_materials (
    id SERIAL PRIMARY KEY,
    course_id INT REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    file_url VARCHAR(255) NOT NULL,
    type material_type_enum NOT NULL,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TYPE visibility_enum AS ENUM ('Public','Private');
-- 21. Communities
CREATE TABLE communities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    visibility visibility_enum DEFAULT 'Public',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 22. Community Categories (Renamed to avoid conflict)
CREATE TABLE community_categories (
    id SERIAL PRIMARY KEY,
    community_id INT REFERENCES communities(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    description TEXT
);

CREATE TYPE post_status_enum AS ENUM ('Published','Draft','Reported');

-- 23. Posts
CREATE TABLE posts (
    id SERIAL PRIMARY KEY,
    community_id INT REFERENCES communities(id) ON DELETE CASCADE,
    category_id INT REFERENCES community_categories(id) ON DELETE SET NULL,
    member_id INT REFERENCES members(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    status post_status_enum DEFAULT 'Published',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 24. Comments
CREATE TABLE comments (
    id SERIAL PRIMARY KEY,
    post_id INT REFERENCES posts(id) ON DELETE CASCADE,
    author_id INT REFERENCES members(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);



CREATE TYPE reaction_type_enum AS ENUM ('Like','Dislike','Love','Angry','Laugh');
-- 25. Reactions
CREATE TABLE reactions (
    id SERIAL PRIMARY KEY,
    post_id INT REFERENCES posts(id) ON DELETE CASCADE,
    member_id INT REFERENCES members(id) ON DELETE CASCADE,
    type reaction_type_enum,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(post_id, member_id)
);

CREATE TYPE report_status_enum AS ENUM ('Pending','Reviewed','Resolved');

-- 26. Reports
CREATE TABLE reports (
    id SERIAL PRIMARY KEY,
    reported_by INT REFERENCES members(id),
    post_id INT REFERENCES posts(id),
    comment_id INT REFERENCES comments(id),
    reason TEXT,
    status report_status_enum DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);