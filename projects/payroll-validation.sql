CREATE TABLE employees (employee_id INTEGER, name TEXT);
CREATE TABLE payroll (employee_id INTEGER, salary DECIMAL(10,2));
INSERT INTO employees VALUES (101,'Example A'),(102,'Example B'),(102,'Example C');
INSERT INTO payroll VALUES (101,5000),(102,0),(999,4500);
-- Duplicate employee IDs
SELECT employee_id, COUNT(*) AS row_count FROM employees GROUP BY employee_id HAVING COUNT(*) > 1;
-- Payroll rows without a matching employee
SELECT p.employee_id FROM payroll p LEFT JOIN employees e ON e.employee_id=p.employee_id WHERE e.employee_id IS NULL;
-- Invalid salary amounts
SELECT employee_id,salary FROM payroll WHERE salary IS NULL OR salary <= 0;
