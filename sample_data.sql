-- Students
INSERT INTO Students VALUES
(1, 'Alice', 'alice@example.com', 20),
(2, 'Bob', 'bob@example.com', 22),
(3, 'Charlie', 'charlie@example.com', 19);

-- Instructors
INSERT INTO Instructors VALUES
(1, 'Dr. Smith', 'Computer Science'),
(2, 'Dr. Johnson', 'Mathematics'),
(3, 'Dr. Lee', 'Physics');

-- Courses
INSERT INTO Courses VALUES
(1, 'Database Systems', 3, 1),
(2, 'Algorithms', 4, 1),
(3, 'Linear Algebra', 3, 2);

-- Enrollments
INSERT INTO Enrollments VALUES
(1, 1, 'A'),
(2, 1, 'B'),
(2, 3, 'A'),
(3, 2, 'B');
