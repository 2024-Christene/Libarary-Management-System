📚 Library Management System

A full-stack Library Management System built using React, Node.js, Express, and MySQL.
This project provides an interactive dashboard to manage books, members, issuing/returning, and analytics efficiently.


🚀 Features

🔐 Authentication

- Member login using Name + Password
- New user registration system

📚 Book Management

- Add new books
- View all books
- Search books by title
- Track total & available copies

👥 Member Management

- Register new members
- View all members
- Delete members

📖 Issue & Return System

- Issue books to members
- Return books
- Automatic update of available copies using triggers

⚠ Overdue Tracking

- Displays books not returned within 7 days
- Visual indicator (🔴) for overdue books

📊 Dashboard Analytics

- Total books
- Total members
- Issued books count
- Overdue books count
- Category-wise book distribution using charts


🛠 Tech Stack

Frontend

- React.js
- Axios
- Recharts (for graphs)
- CSS (custom styling)

Backend

- Node.js
- Express.js
- MySQL

Database Concepts Used

- Tables
- Views
- Triggers
- Joins
- Aggregate Functions

---

🗄 Database Design

Tables

Members

- member_id (Primary Key)
- name
- email
- password

Books

- book_id (Primary Key)
- title
- category
- total_copies
- available_copies

Issue

- issue_id (Primary Key)
- member_id (Foreign Key)
- book_id (Foreign Key)
- issue_date
- return_date

---

👁 Views

IssuedBooks

- Combines data from Members, Books, and Issue using JOIN

BookSummary

- Shows category-wise total and available books using GROUP BY

OverdueBooks

- Displays books not returned within 7 days


⚙ Triggers

after_issue_insert

- Decreases available copies when a book is issued

after_return_update

- Increases available copies when a book is returned



📊 How It Works

1. User logs in or registers
2. Dashboard displays statistics
3. Admin can:
   - Add books
   - Add members
   - Issue books
4. Triggers automatically update book availability
5. Views generate summarized and joined data
6. Frontend displays data dynamically using API


🧠 Key Concepts Demonstrated

- Full Stack Development
- REST API Design
- Database Normalization
- SQL Joins & Views
- Triggers Automation
- State Management in React
- Data Visualization


▶ How to Run the Project

1️⃣ Backend Setup

cd backend
npm install
node server.js


2️⃣ Frontend Setup

cd frontend
npm install
npm start

3️⃣ Database Setup

- Create database in MySQL
- Run table creation scripts
- Insert sample data
- Create views and triggers
