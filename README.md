# Employee Attrition Prediction System

A full-stack Machine Learning web application that predicts employee attrition risk using HR analytics and supervised machine learning. The system enables HR professionals to manage employee records, generate attrition predictions, visualize analytics, and download professional reports.

---

## Features

### Authentication
- User Registration
- User Login
- Protected Routes using JWT

### Employee Management
- Add Employee
- Edit Employee
- Delete Employee
- Search Employees
- Employee Details

### Machine Learning
- Single Employee Attrition Prediction
- Bulk Employee Prediction
- Attrition Probability
- Risk Level Classification
- Logistic Regression Model
- Decision Tree Comparison
- Random Forest Comparison

### Dashboard
- Total Employees
- High Risk Employees
- Attrition Rate
- Recent Employees

### Analytics
- Risk Distribution
- Department Analysis
- Job Role Distribution
- Salary Distribution
- Overtime Analysis

### Reports
- PDF Report
- CSV Report
- Department Summary
- High Risk Employee Summary

---

# Tech Stack

### Frontend
- React.js
- React Router
- Axios
- Chart.js
- CSS

### Backend
- Flask
- Python
- REST API

### Database
- PostgreSQL

### Machine Learning
- Scikit-learn
- Pandas
- NumPy
- Joblib

---

# Machine Learning Models

- Logistic Regression (Best Model)
- Decision Tree
- Random Forest

The application automatically selects the best-performing model after training.

---

# Project Structure

```
employee-attrition-system
│
├── backend
├── frontend
├── screenshots
├── README.md
└── requirements.txt
```

---

# Screenshots

## Dashboard

![Dashboard](screenshots/dash1.png)

---

## Add Employee

![Add Employee](screenshots/addemp1.png)

![Add Employee](screenshots/addemp2.png)

---

## Employee Search

![Employee Search](screenshots/searchemp1.png)

---

## Single Employee Prediction

![Prediction](screenshots/home1.png)

---

## Bulk Prediction

![Bulk Prediction](screenshots/predictallemp1.png)

![Bulk Prediction](screenshots/predictallemp2.png)

---

## Department Analytics

![Department](screenshots/dept1.png)

---

## Job Role Analytics

![Job Role](screenshots/jobrole1.png)

---

## Overtime Analytics

![Overtime](screenshots/overtime1.png)

---

## Salary Distribution

![Salary](screenshots/salarydistribution1.png)

---

## Risk Distribution

![Risk](screenshots/risk1.png)

---

## Reports

![Reports](screenshots/reports1.png)

![Reports](screenshots/reports2.png)

---

# Installation

## Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

python app.py
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# Future Improvements

- Email Notifications
- Role-Based Access Control
- Cloud Deployment
- Real-time Monitoring
- Explainable AI
- Advanced HR Insights

---

# Author

**Sakshi Bilimagga**

Bachelor of Engineering (Computer Science and Engineering)

Maharaja Institute of Technology, Thandavapura