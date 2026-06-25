-- Supabase Schema for Rupankar Halder's Portfolio

-- 1. HOME SECTION
CREATE TABLE IF NOT EXISTS public.home_section (
    id INT PRIMARY KEY DEFAULT 1,
    greeting TEXT NOT NULL DEFAULT 'Hi, I''m Rupankar Halder',
    titles TEXT[] NOT NULL DEFAULT ARRAY['AI / ML ENGINEER', 'PYTHON DEVELOPER', 'DATA SCIENTIST', 'PHOTOGRAPHER', 'GAMER'],
    objective_text TEXT NOT NULL DEFAULT 'My objective is to push the boundaries of Artificial Intelligence and Automation by creating scalable, high-performance applications that reduce latency and manual effort.',
    btn_label TEXT NOT NULL DEFAULT 'VIEW MY WORK',
    CONSTRAINT one_row CHECK (id = 1)
);

-- RLS for home_section
ALTER TABLE public.home_section ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read home_section" ON public.home_section FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow admin write home_section" ON public.home_section FOR ALL TO authenticated USING (true);

-- Seed home_section
INSERT INTO public.home_section (id, greeting, titles, objective_text, btn_label)
VALUES (1, 'Hi, I''m Rupankar Halder', ARRAY['AI / ML ENGINEER', 'PYTHON DEVELOPER', 'DATA SCIENTIST', 'PHOTOGRAPHER', 'GAMER'], 'My objective is to push the boundaries of Artificial Intelligence and Automation by creating scalable, high-performance applications that reduce latency and manual effort. I envision a future where intelligent assistants and optimized models empower users to achieve more with their data.', 'VIEW MY WORK')
ON CONFLICT (id) DO NOTHING;


-- 2. ABOUT SECTION
CREATE TABLE IF NOT EXISTS public.about_section (
    id INT PRIMARY KEY DEFAULT 1,
    lead_text TEXT NOT NULL DEFAULT 'It''s me Rupankar Halder.',
    bio_paragraphs TEXT[] NOT NULL DEFAULT ARRAY[
        'My academic journey began with a Bachelor of Science in Cyber Security at Netaji Subhash Engineering College, where I built a strong foundational understanding of technical architecture and secure systems. I later expanded my expertise by earning my Master of Computer Applications (MCA) from Adamas University, developing deep proficiency in programming languages like Python, C++, MySQL, HTML, CSS, and JavaScript alongside advanced machine learning frameworks.',
        'Now, my focus has been entirely dedicated to building scalable AI architectures and optimizing traditional ML pipelines to significantly boost engineering efficiency. I specialize in utilizing Python, predictive modeling, and NLP to solve real-world technical challenges. By designing end-to-end AI solutions and automated benchmarking systems, I strive to create intelligent, impactful technology.'
    ],
    stats JSONB NOT NULL DEFAULT '[
        {"number": "AI/ML", "label": "Engineering"},
        {"number": "Python", "label": "Development"},
        {"number": "Data", "label": "Analysis"}
    ]'::jsonb,
    CONSTRAINT one_row CHECK (id = 1)
);

-- RLS for about_section
ALTER TABLE public.about_section ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read about_section" ON public.about_section FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow admin write about_section" ON public.about_section FOR ALL TO authenticated USING (true);

-- Seed about_section
INSERT INTO public.about_section (id, lead_text, bio_paragraphs, stats)
VALUES (
    1, 
    'It''s me Rupankar Halder.', 
    ARRAY[
        'My academic journey began with a Bachelor of Science in Cyber Security at Netaji Subhash Engineering College, where I built a strong foundational understanding of technical architecture and secure systems. I later expanded my expertise by earning my Master of Computer Applications (MCA) from Adamas University, developing deep proficiency in programming languages like Python, C++, MySQL, HTML, CSS, and JavaScript alongside advanced machine learning frameworks.',
        'Now, my focus has been entirely dedicated to building scalable AI architectures and optimizing traditional ML pipelines to significantly boost engineering efficiency. I specialize in utilizing Python, predictive modeling, and NLP to solve real-world technical challenges. By designing end-to-end AI solutions and automated benchmarking systems, I strive to create intelligent, impactful technology.'
    ],
    '[
        {"number": "AI/ML", "label": "Engineering"},
        {"number": "Python", "label": "Development"},
        {"number": "Data", "label": "Analysis"}
    ]'::jsonb
)
ON CONFLICT (id) DO NOTHING;


-- 3. ABOUT TIMELINE (Roadmap in Creative Space/Academic Journey)
CREATE TABLE IF NOT EXISTS public.about_timeline (
    id SERIAL PRIMARY KEY,
    years TEXT NOT NULL,
    title TEXT NOT NULL,
    subtitle TEXT NOT NULL,
    display_order INT NOT NULL DEFAULT 0
);

-- RLS for about_timeline
ALTER TABLE public.about_timeline ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read about_timeline" ON public.about_timeline FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow admin write about_timeline" ON public.about_timeline FOR ALL TO authenticated USING (true);

-- Seed about_timeline
INSERT INTO public.about_timeline (years, title, subtitle, display_order) VALUES
('2023-2025', 'MCA', 'Adamas University', 1),
('2020-2023', 'BSc Cyber Security', 'NSEC', 2),
('2020', 'CBSE Class 12', 'Bodhisukha School', 3),
('2018', 'CBSE Class 10', 'BDMI School', 4)
ON CONFLICT DO NOTHING;


-- 4. PROJECTS SECTION
CREATE TABLE IF NOT EXISTS public.projects (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT NOT NULL DEFAULT '✦',
    project_url TEXT,
    display_order INT NOT NULL DEFAULT 0
);

-- RLS for projects
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read projects" ON public.projects FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow admin write projects" ON public.projects FOR ALL TO authenticated USING (true);

-- Seed projects
INSERT INTO public.projects (title, category, description, icon, display_order) VALUES
('Aura', 'RAG Application', 'An advanced AI application leveraging Retrieval-Augmented Generation (RAG) architecture to provide highly contextual, accurate, and source-grounded responses by querying custom data environments.', '✦', 1),
('Desktop Voice Assistant', 'Interactive AI Agent', 'A locally hosted, voice-activated assistant designed to automate desktop tasks, retrieve information, and execute system commands seamlessly using speech recognition and NLP.', '◈', 2),
('Sentiment Analysis Tool', 'Data Processing Pipeline', 'A machine learning model built to analyze textual data streams, extracting emotional sentiment and classifying user intent with high accuracy for predictive modeling.', '✧', 3)
ON CONFLICT DO NOTHING;


-- 5. SKILLS SECTION
CREATE TABLE IF NOT EXISTS public.skills (
    id SERIAL PRIMARY KEY,
    category_name TEXT NOT NULL,
    tags TEXT[] NOT NULL,
    display_order INT NOT NULL DEFAULT 0
);

-- RLS for skills
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read skills" ON public.skills FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow admin write skills" ON public.skills FOR ALL TO authenticated USING (true);

-- Seed skills
INSERT INTO public.skills (category_name, tags, display_order) VALUES
('Machine Learning & AI', ARRAY['Python', 'RAG Architectures', 'NLP / Sentiment Analysis', 'Predictive Modeling', 'Data Engineering'], 1),
('Cyber Security', ARRAY['Vulnerability Assessment', 'Network Defense', 'Secure Application Design', 'Threat Analysis', 'Cryptography'], 2),
('Development & Tools', ARRAY['React & Vite', 'JavaScript / HTML / CSS', 'Git & Version Control', 'LaTeX (Typesetting)', 'UI/UX Strategy'], 3)
ON CONFLICT DO NOTHING;


-- 6. RESUME TIMELINE
CREATE TABLE IF NOT EXISTS public.resume_timeline (
    id SERIAL PRIMARY KEY,
    period_label TEXT NOT NULL,
    role TEXT NOT NULL,
    institution TEXT NOT NULL,
    description TEXT NOT NULL,
    display_order INT NOT NULL DEFAULT 0
);

-- RLS for resume_timeline
ALTER TABLE public.resume_timeline ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read resume_timeline" ON public.resume_timeline FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow admin write resume_timeline" ON public.resume_timeline FOR ALL TO authenticated USING (true);

-- Seed resume_timeline
INSERT INTO public.resume_timeline (period_label, role, institution, description, display_order) VALUES
('Present', 'Master of Computer Applications (MCA)', 'Adamas University', 'Advancing expertise in software architecture, advanced computing, and intelligent systems development.', 1),
('Recent Work', 'Machine Learning Engineer', 'Independent Projects', 'Architecting AI solutions including ''Aura'' (a RAG application), a desktop voice assistant, and custom sentiment analysis tools.', 2),
('Foundation', 'BSc in Cyber Security', 'Netaji Subhash Engineering College', 'Developed a rigorous foundation in system vulnerabilities, network defense, and secure application development.', 3)
ON CONFLICT DO NOTHING;


-- 7. EXTRA / PASSIONS
CREATE TABLE IF NOT EXISTS public.extra_passions (
    id SERIAL PRIMARY KEY,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT NOT NULL,
    display_order INT NOT NULL DEFAULT 0
);

-- RLS for extra_passions
ALTER TABLE public.extra_passions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read extra_passions" ON public.extra_passions FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow admin write extra_passions" ON public.extra_passions FOR ALL TO authenticated USING (true);

-- Seed extra_passions
INSERT INTO public.extra_passions (category, description, icon, display_order) VALUES
('Music & Composition', 'I enjoy composing on the guitar and have a deep love for fast-paced romantic tracks like ''Chand Sifarish''.', '🎸', 1),
('Gaming & Strategy', 'Huge fan of immersive worlds like Red Dead Redemption 2 and competitive play in Valorant.', '🎮', 2),
('Cultural Leadership', 'I organized ''PROMINATI MOHOTSAV 2026'', a large-scale dance and cultural festival.', '🎭', 3),
('Creative Arts', 'Passionate about photography and video editing, blending tech with visual storytelling.', '📸', 4)
ON CONFLICT DO NOTHING;


-- 8. CONTACT INFORMATION & LINKS
CREATE TABLE IF NOT EXISTS public.contact_info (
    id INT PRIMARY KEY DEFAULT 1,
    linkedin_url TEXT NOT NULL DEFAULT 'https://linkedin.com/in/yourprofile',
    github_url TEXT NOT NULL DEFAULT 'https://github.com/yourusername',
    email_address TEXT DEFAULT 'your.email@example.com',
    web3forms_key TEXT NOT NULL DEFAULT 'ac0e405b-9d47-4615-b680-103cd094d284',
    resume_download_url TEXT DEFAULT '/Rupankar_Halder_Resume.pdf',
    CONSTRAINT one_row CHECK (id = 1)
);

-- RLS for contact_info
ALTER TABLE public.contact_info ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read contact_info" ON public.contact_info FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow admin write contact_info" ON public.contact_info FOR ALL TO authenticated USING (true);

-- Seed contact_info
INSERT INTO public.contact_info (id, linkedin_url, github_url, web3forms_key, resume_download_url)
VALUES (1, 'https://linkedin.com/in/yourprofile', 'https://github.com/yourusername', 'ac0e405b-9d47-4615-b680-103cd094d284', '/Rupankar_Halder_Resume.pdf')
ON CONFLICT (id) DO NOTHING;


-- 9. CONTACT SUBMISSIONS
CREATE TABLE IF NOT EXISTS public.contact_submissions (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS for contact_submissions (public can insert, but only admin/authenticated can select/delete)
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public insert contact_submissions" ON public.contact_submissions FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Allow admin access contact_submissions" ON public.contact_submissions FOR ALL TO authenticated USING (true);
