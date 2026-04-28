# SpendSmart-Frontend

## Introduction

SpendSmart Frontend is a web-based personal finance management system developed using **Angular**. The main purpose of this application is to help users manage their daily financial activities in an organized and efficient manner. It provides an interactive user interface where users can record income, track expenses, create budgets, and monitor recurring transactions.

The application is designed with a modern responsive layout so that it can be used smoothly on desktop as well as mobile devices. It communicates with backend microservices developed in Spring Boot through REST APIs.

---

## Objective of the Project

The objective of SpendSmart Frontend is to simplify personal money management by providing a single platform where users can:

- Maintain records of income and expenses  
- Analyze financial balance  
- Set budget limits for categories  
- Automate recurring payments or income  
- Access an admin dashboard for management purposes  

This system helps users develop better spending habits and maintain financial discipline.

---

## Key Features

### 1. User Authentication

The application includes a secure login and registration system. Users can create an account and log in using valid credentials. JWT token-based authentication is used to protect routes and maintain secure sessions.

### 2. Dashboard Module

The dashboard acts as the home page after login. It provides a complete overview of the user’s financial status including:

- Total Income  
- Total Expenses  
- Available Balance  
- Expense Category Chart  
- Recent Transactions  

This gives users a quick summary of their financial condition.

### 3. Expense Management

Users can add, edit, delete, and search expense records. Expenses can be categorized into sections such as food, travel, shopping, bills, etc. This module helps users understand where their money is being spent.

### 4. Income Management

The income module allows users to maintain records of salary, freelance earnings, business income, gifts, and other sources. Users can add new records and manage previous entries.

### 5. Budget Management

Users can define spending limits for different categories. The system compares actual spending with the assigned limit and displays progress visually using progress bars.

### 6. Recurring Transactions

This feature is useful for monthly salary, rent, subscriptions, EMI payments, or utility bills. Users can create recurring entries that can be triggered automatically.

### 7. Admin Dashboard

An admin module is provided for system monitoring and management. The admin can:

- View total users  
- View system statistics  
- Search registered users  
- Delete users if required  

---

## User Interface Design

The frontend is designed using Angular standalone components with custom CSS styling. A fixed sidebar navigation system is used for easy movement between modules. Toast notifications are integrated to show success, warning, and error messages during operations.

The interface is responsive, clean, and user-friendly.

---

## Technology Stack Used

- **Angular** – Frontend Framework  
- **TypeScript** – Programming Language  
- **HTML5** – Structure of Pages  
- **CSS3** – Styling and Responsive Design  
- **Chart.js** – Graphical Expense Analysis    
- **Angular Router** – Navigation Between Pages  
- **HttpClient** – API Communication  

---

## System Working

1. User opens the application.  
2. User registers or logs in.  
3. JWT token is stored after successful login.  
4. User accesses dashboard and modules.  
5. Frontend sends requests to backend microservices.  
6. Data is displayed dynamically in tables, cards, and charts.  

---

## Advantages of the System

- Easy financial tracking  
- Saves time through automation  
- Helps control unnecessary expenses  
- User-friendly interface  
- Secure authentication system  
- Real-time data management  

---

## Future Scope

The project can be further enhanced by adding:

- Dark mode  
- Monthly downloadable reports  
- AI-based spending suggestions  
- Email notifications  
- Cloud deployment  
- Multi-currency support  

---

SpendSmart Frontend is an efficient and practical personal finance management application. It combines modern UI design with useful financial features to help users monitor and improve their financial habits. The project demonstrates the effective use of Angular in developing scalable and responsive frontend systems.

---
