-- 1. Students enrolled in "Database Systems"
SELECT s.name
FROM Students s
JOIN Enrollments e ON s.student_id = e.student_id
JOIN Courses c ON e.course_id = c.course_id
WHERE c.title = 'Database Systems';

-- 2. Courses with instructor names
SELECT c.title AS course, i.name AS instructor
FROM Courses c
JOIN Instructors i ON c.instructor_id = i.instructor_id;

-- 3. Students not enrolled in any course
SELECT name
FROM Students
WHERE student_id NOT IN (SELECT student_id FROM Enrollments);

-- 4. Update student email
UPDATE Students
SET email = 'alice_new@example.com'
WHERE student_id = 1;

-- 5. Delete a course by ID
DELETE FROM Courses
WHERE course_id = 3;
