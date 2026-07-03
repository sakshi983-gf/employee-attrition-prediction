DROP TABLE IF EXISTS predictions;
DROP TABLE IF EXISTS employees;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role VARCHAR(20) DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
DROP TABLE IF EXISTS predictions;
DROP TABLE IF EXISTS employees;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role VARCHAR(20) DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE employees (
    id SERIAL PRIMARY KEY,

    employee_number INT UNIQUE,

    age INT,
    gender VARCHAR(20),

    department VARCHAR(100),
    job_role VARCHAR(100),
    education_field VARCHAR(100),

    business_travel VARCHAR(50),

    marital_status VARCHAR(50),

    distance_from_home INT,

    education INT,

    environment_satisfaction INT,

    job_satisfaction INT,

    monthly_income INT,

    monthly_rate INT,

    num_companies_worked INT,

    overtime VARCHAR(10),

    percent_salary_hike INT,

    performance_rating INT,

    relationship_satisfaction INT,

    stock_option_level INT,

    total_working_years INT,

    training_times_last_year INT,

    work_life_balance INT,

    years_at_company INT,

    years_in_current_role INT,

    years_since_last_promotion INT,

    years_with_curr_manager INT,

    prediction VARCHAR(20),

    prediction_probability FLOAT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE predictions (
    id SERIAL PRIMARY KEY,

    employee_id INT REFERENCES employees(id) ON DELETE CASCADE,

    prediction VARCHAR(20),

    probability FLOAT,

    top_reasons TEXT,

    model_used VARCHAR(100),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
