CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'applicant')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS jobs (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    company VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    employment_type VARCHAR(50) NOT NULL CHECK (employment_type IN ('Full Time', 'Part Time', 'Internship', 'Contract')),
    description TEXT NOT NULL,
    requirements TEXT NOT NULL,
    salary VARCHAR(255),
    deadline DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS applications (
    id SERIAL PRIMARY KEY,
    applicant_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    job_id INTEGER NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    resume VARCHAR(255) NOT NULL,
    cover_letter TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Shortlisted', 'Rejected', 'Selected')),
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(applicant_id, job_id)
);

-- Insert sample admin
-- password is 'admin123' hashed with bcrypt (salt rounds: 10)
INSERT INTO users (name, email, password, phone, role) 
VALUES ('System Admin', 'admin@example.com', '$2b$10$Ew.qM.M692N0l6JgE7u3n.T.pW.ZfS.V6g3d3r3G6O.kXhK3y7f3O', '1234567890', 'admin')
ON CONFLICT (email) DO NOTHING;

-- Insert sample applicant
-- password is 'applicant123'
INSERT INTO users (name, email, password, phone, role) 
VALUES ('John Doe', 'applicant@example.com', '$2b$10$wT3wY2k/5E1Tz8w.7L7t..1C7N1o.1l1/n/C6sD2K2.G3w3k/g4/2', '0987654321', 'applicant')
ON CONFLICT (email) DO NOTHING;

-- Insert sample jobs
INSERT INTO jobs (title, company, location, employment_type, description, requirements, salary, deadline) 
VALUES 
('Frontend React Developer', 'TechNova Solutions', 'Remote', 'Full Time', 'We are looking for a skilled React developer to join our frontend team.', 'React, JavaScript, Tailwind CSS', '$80,000 - $100,000', '2026-10-01'),
('Backend Node.js Engineer', 'CloudSync Inc.', 'San Francisco, CA', 'Full Time', 'Join our backend team building high-performance Node.js APIs.', 'Node.js, Express, PostgreSQL, REST APIs', '$90,000 - $120,000', '2026-10-15'),
('Summer Software Intern', 'Innovatech', 'New York, NY', 'Internship', 'Looking for enthusiastic students for our summer internship program.', 'Basic programming skills, eagerness to learn', '$20/hr', '2026-05-01')
ON CONFLICT DO NOTHING;
