-- ENUM types (PostgreSQL requires explicit enum creation)

CREATE TYPE status_enum AS ENUM ('Active','Suspended');
CREATE TYPE course_status_enum AS ENUM ('Active','Archived');
CREATE TYPE material_type_enum AS ENUM ('Document','Video','Slide','Other');
CREATE TYPE enrollment_status_enum AS ENUM ('Active','Completed','Dropped');



-- 2. Courses
CREATE TABLE courses (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    category VARCHAR(100), -- e.g., IT, Business
    teacher_id INT REFERENCES supporters(id) ON DELETE SET NULL,
    duration VARCHAR(50), -- e.g., "10 weeks"
    start_date DATE,
    end_date DATE,
    status course_status_enum DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Course Materials
CREATE TABLE course_materials (
    id SERIAL PRIMARY KEY,
    course_id INT REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    file_url VARCHAR(255) NOT NULL, -- PDF, video, docs
    type material_type_enum NOT NULL,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Enrollments
CREATE TABLE enrollments (
    id SERIAL PRIMARY KEY,
    course_id INT REFERENCES courses(id) ON DELETE CASCADE,
    student_id INT REFERENCES supporters(id) ON DELETE CASCADE,
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status enrollment_status_enum DEFAULT 'Active'
);

-- 5. Assignments
CREATE TABLE assignments (
    id SERIAL PRIMARY KEY,
    course_id INT REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    due_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. Submissions
CREATE TABLE submissions (
    id SERIAL PRIMARY KEY,
    assignment_id INT REFERENCES assignments(id) ON DELETE CASCADE,
    student_id INT REFERENCES supporters(id) ON DELETE CASCADE,
    file_url VARCHAR(255),
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    grade VARCHAR(10),
    feedback TEXT
);

-- 7. Quizzes
CREATE TABLE quizzes (
    id SERIAL PRIMARY KEY,
    course_id INT REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    total_marks INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. Quiz Questions
CREATE TABLE quiz_questions (
    id SERIAL PRIMARY KEY,
    quiz_id INT REFERENCES quizzes(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    options JSONB NOT NULL, -- {"a":"Option1","b":"Option2"}
    correct_answer VARCHAR(5) NOT NULL
);

-- 9. Quiz Results
CREATE TABLE quiz_results (
    id SERIAL PRIMARY KEY,
    quiz_id INT REFERENCES quizzes(id) ON DELETE CASCADE,
    student_id INT REFERENCES supporters(id) ON DELETE CASCADE,
    score INT NOT NULL,
    taken_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
