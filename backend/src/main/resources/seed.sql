-- ============================================================
-- RozgaarHub - Database Seed Data
-- Run this AFTER starting the Spring Boot app once
-- (tables are auto-created by Hibernate ddl-auto=update)
-- ============================================================

-- Admin user (password: admin123)
-- BCrypt hash of "admin123"
INSERT INTO users (name, email, password, phone, is_active, role, created_at)
VALUES ('Admin', 'admin@rozgaarhub.com',
        '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh7y',
        '9999999999', true, 'ADMIN', NOW())
ON CONFLICT (email) DO NOTHING;

-- Sample Jobs
INSERT INTO jobs (title, company, description, job_type, area, location, salary, experience, skills, last_date, is_active, is_featured, created_at)
VALUES
('Java Backend Developer', 'TechCorp India', 'We are looking for an experienced Java backend developer to work on our microservices architecture using Spring Boot and PostgreSQL.', 'FULL_TIME', 'NOIDA', 'Noida Sector 62', '6-10 LPA', '2-4 years', 'Java, Spring Boot, PostgreSQL, REST APIs, Microservices', '2025-03-31', true, true, NOW()),

('React Frontend Developer', 'StartupX', 'Join our fast-growing startup as a React developer. You will build user-facing features for our SaaS platform using React, TypeScript, and Tailwind CSS.', 'FULL_TIME', 'GURUGRAM', 'Gurugram Sector 44', '5-8 LPA', '1-3 years', 'React, TypeScript, Tailwind CSS, REST APIs, Git', '2025-03-25', true, true, NOW()),

('Python Data Analyst', 'Analytics Hub', 'Analyze large datasets and build dashboards using Python, Pandas, and Power BI for our e-commerce clients.', 'FULL_TIME', 'SAKET', 'Saket District Centre', '4-7 LPA', '1-2 years', 'Python, Pandas, SQL, Power BI, Excel', '2025-04-05', true, false, NOW()),

('Full Stack Developer Intern', 'DevNest Solutions', 'Exciting internship opportunity for CSE students. Work on real projects using Node.js, React, and MongoDB. Stipend: 10,000-15,000/month.', 'INTERNSHIP', 'ROHINI', 'Rohini Sector 11', '10,000-15,000/month', 'Fresher', 'HTML, CSS, JavaScript, React, Node.js basics', '2025-03-20', true, true, NOW()),

('DevOps Engineer', 'CloudBase Technologies', 'We need a DevOps engineer to manage our AWS infrastructure, CI/CD pipelines, Docker containers and Kubernetes clusters.', 'FULL_TIME', 'CONNAUGHT_PLACE', 'Barakhamba Road, CP', '8-14 LPA', '3-5 years', 'AWS, Docker, Kubernetes, Jenkins, Terraform, Linux', '2025-04-10', true, false, NOW()),

('Android Developer', 'AppFactory', 'Build and maintain Android applications for our 500K+ user base using Kotlin and Jetpack Compose.', 'FULL_TIME', 'DWARKA', 'Dwarka Sector 10', '5-9 LPA', '2-4 years', 'Kotlin, Android SDK, Jetpack Compose, Firebase, REST APIs', '2025-03-28', true, false, NOW()),

('UI/UX Designer', 'DesignWave Studio', 'Create stunning user interfaces and conduct user research for our portfolio of mobile and web apps. Remote-friendly role.', 'FULL_TIME', 'REMOTE', 'Work From Home', '4-7 LPA', '1-3 years', 'Figma, Adobe XD, User Research, Prototyping, Wireframing', '2025-04-15', true, true, NOW()),

('PHP WordPress Developer', 'WebCraft Agency', 'Develop and customize WordPress themes and plugins for our digital marketing agency clients in Delhi NCR.', 'PART_TIME', 'KAROL_BAGH', 'Karol Bagh Main Market', '2-4 LPA', '1-2 years', 'PHP, WordPress, MySQL, HTML, CSS, JavaScript', '2025-03-22', true, false, NOW()),

('Data Science Intern', 'AI Minds', 'Work on machine learning models and data pipelines under the guidance of senior data scientists. Great learning opportunity.', 'INTERNSHIP', 'NEHRU_PLACE', 'Nehru Place Tech Hub', '8,000-12,000/month', 'Fresher', 'Python, Machine Learning basics, Pandas, NumPy, Scikit-learn', '2025-03-18', true, false, NOW()),

('Node.js Backend Developer', 'FinTech Solutions', 'Build scalable APIs for our fintech platform handling 1M+ transactions daily. Experience with microservices required.', 'FULL_TIME', 'LAXMI_NAGAR', 'Laxmi Nagar District Centre', '7-12 LPA', '2-5 years', 'Node.js, Express, MongoDB, Redis, Microservices, AWS', '2025-04-08', true, false, NOW()),

('QA Test Engineer', 'QualityFirst IT', 'Manual and automation testing for web and mobile applications. Selenium WebDriver experience required.', 'FULL_TIME', 'PITAMPURA', 'Pitampura North West Delhi', '4-6 LPA', '1-3 years', 'Selenium, Java, TestNG, JIRA, Manual Testing, API Testing', '2025-04-12', true, false, NOW()),

('Cloud Support Freelancer', 'RemoteWork Hub', 'Provide AWS/GCP cloud support and DevOps assistance to startups on a project basis. Flexible hours.', 'FREELANCE', 'REMOTE', 'Remote', '500-1500/hour', '2+ years', 'AWS, GCP, Linux, Docker, Networking', '2025-04-20', true, false, NOW());
