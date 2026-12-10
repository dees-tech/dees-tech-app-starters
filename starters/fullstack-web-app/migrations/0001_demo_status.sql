CREATE TABLE demo_status (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  message TEXT NOT NULL
);

INSERT INTO demo_status (id, message) VALUES (1, 'Synthetic D1 fixture is ready.');
