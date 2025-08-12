
use new;
CREATE TABLE departments (
    dept_id INT PRIMARY KEY,
    dept_name VARCHAR(50)
);

-- Step 3: Recreate employees table with FK
CREATE TABLE employees (
    emp_id INT PRIMARY KEY,
    emp_name VARCHAR(50),
    dept_id INT,
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);

-- Step 4: Insert into departments
INSERT INTO departments (dept_id, dept_name) VALUES
(10, 'HR'),
(20, 'Finance'),
(30, 'Engineering'),
(50, 'Marketing');

-- Step 5: Insert into employees
INSERT INTO employees (emp_id, emp_name, dept_id) VALUES
(1, 'Alice', 10),
(2, 'Bob', 20),
(3, 'Carol', 10),
(4, 'Dave', 30);

INSERT INTO employees (emp_id, emp_name, dept_id)
VALUES (6, 'Frank', NULL);

select * from departments;
select * from employees;

CREATE TABLE emp (
    emp_id INT PRIMARY KEY,
    emp_name VARCHAR(50),
    dept_id INT,
    salary INT
);

INSERT INTO emp (emp_id, emp_name, dept_id, salary) VALUES
(1, 'Alice', 10, 3000),
(2, 'Bob', 10, 4000),
(3, 'Carol', 20, 5000),
(4, 'Dave', 20, 6000),
(5, 'Eve', 30, 7000),
(6, 'Frank', 30, 8000),
(7, 'Grace', 40, NULL);


select * from ( 
             select emp_name,
             ROW_NUMBER() over (order by salary desc) as rn
             from emp
             ) as sub ;
             
select emp_name,
             ROW_NUMBER() over (order by salary desc) as rn
             from emp;

select emp_name, dept_id,
             ROW_NUMBER() over (partition by dept_id order  by salary desc) as rn
             from emp;
             
 -- EXISTS, it uses the actual values returned from the subquery.
SELECT dept_name
FROM departments d
WHERE EXISTS (
    SELECT e.emp_id
    FROM employees e
    WHERE e.dept_id = d.dept_id
);

--  IN => "Is this outer_column value present in the result set of the subquery?"
SELECT dept_name
FROM departments
WHERE dept_id IN (
    SELECT dept_id
    FROM employees
);

-- not in 
SELECT dept_name
FROM departments
WHERE dept_id NOT IN (
    SELECT dept_id
    FROM employees
);

-- not exist
SELECT dept_name
FROM departments d
WHERE NOT EXISTS (
    SELECT 1
    FROM employees e
    WHERE e.dept_id = d.dept_id
);


-- ANy  “Is the condition true for at least one value in the list?”
SELECT emp_name
FROM employees
WHERE dept_id = any (
    SELECT dept_id
    FROM departments
    WHERE dept_name IN ('HR', 'Finance')
);

-- | Keyword | Meaning                                           |
-- | ------- | ------------------------------------------------- |
-- | `ANY`   | Condition must be true for **at least one** value |
-- | `ALL`   | Condition must be true for **every** value        |
