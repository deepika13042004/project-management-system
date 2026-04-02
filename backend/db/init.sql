CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  description TEXT,
  status VARCHAR(50) NOT NULL DEFAULT 'planning',
  start_date DATE,
  due_date DATE,
  budget NUMERIC(12, 2) DEFAULT 0,
  actual_cost NUMERIC(12, 2) DEFAULT 0
);

CREATE TABLE IF NOT EXISTS tasks (
  id SERIAL PRIMARY KEY,
  project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
  assignee_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  title VARCHAR(250) NOT NULL,
  description TEXT,
  status VARCHAR(50) NOT NULL DEFAULT 'todo',
  priority VARCHAR(20) NOT NULL DEFAULT 'Medium',
  due_date DATE,
  progress INTEGER NOT NULL DEFAULT 0,
  parent_task_id INTEGER REFERENCES tasks(id) ON DELETE SET NULL
);

TRUNCATE users, projects, tasks RESTART IDENTITY CASCADE;

INSERT INTO users(name, email) VALUES
('Anita Sharma', 'anita.sharma@example.com'),
('Rohan Verma', 'rohan.verma@example.com'),
('Meera Patel', 'meera.patel@example.com');

INSERT INTO projects(name, description, status, start_date, due_date, budget, actual_cost) VALUES
('Website Redesign', 'Update brand website and landing pages', 'active', '2026-03-01', '2026-04-30', 12000, 8500),
('Mobile App Launch', 'Build and deploy the first mobile release', 'planning', '2026-04-10', '2026-05-20', 25000, 0);

INSERT INTO tasks(project_id, assignee_id, title, description, status, priority, due_date, progress) VALUES
(1, 1, 'Wireframe homepage', 'Create homepage wireframe and gather feedback', 'done', 'High', '2026-03-07', 100),
(1, 2, 'Build landing page', 'Develop the marketing landing page in Angular', 'in-progress', 'Medium', '2026-03-20', 65),
(1, 3, 'Content review', 'Review text and graphics for all pages', 'todo', 'Low', '2026-03-25', 0),
(2, 2, 'Define app features', 'Create MVP scope and user stories for mobile app', 'todo', 'High', '2026-04-15', 0);
