
CREATE TABLE lists (
  list_id SERIAL PRIMARY KEY,
  list_name TEXT UNIQUE NOT NULL
);

CREATE TABLE todos (
  todo_id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE todo_lists (
  todo_id INTEGER NOT NULL REFERENCES todos(todo_id) ON DELETE CASCADE,
  list_id INTEGER NOT NULL REFERENCES categories(list_id) ON DELETE CASCADE,
  PRIMARY KEY (todo_id, list_id)
);

CREATE INDEX idx_todo_lists_todo_id ON todo_lists(todo_id);
CREATE INDEX idx_todo_lists_list_id ON todo_lists(category_id);

INSERT INTO lists (name) VALUES ('Work'), ('Personal'), ('Urgent');

INSERT INTO todos (title, status, priority) VALUES
('Finish assignment','in_progress', 'high'),
('Buy groceries', 'pending', 'low'),
('Read book', 'completed', 'medium');

INSERT INTO todo_categories (todo_id, list_id) VALUES
(1, 1), (1, 3), (2, 2), (3, 2);