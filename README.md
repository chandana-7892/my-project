# 💰  Intelligent Expense Tracker

Managing money can be stressful, so I built this simple web app to make it easier to track daily expenses and stay within budget.

This is a beginner-friendly Flask application where you can add expenses, set a monthly budget, and instantly see how much you’ve spent and how much is left.

## 🚀 What this project does

- Lets you set a monthly budget
- Add your daily expenses
- Automatically calculates:
  - Total spending
  - Remaining balance
  - Whether you’ve exceeded your budget
- Shows simple insights and alerts based on your spending habits
- Displays all your expenses in a clean table

## 🛠️ Built with

- Python (Flask)
- SQLite (database)
- HTML, CSS, JavaScript
- Chart.js (for future enhancement)

## 📂 Project structure

my-project/  

  - app.py
    
  - database.db

templates/

    - index.html

static/

    - style.css
    
    - script.js

README.md

## ▶️ How to run this project

1. Clone the repository

   git clone https://github.com/chandana-7892/my-project.git

   cd my-project

3. Install Flask

   pip install flask

5. Run the app

    python app.py
 
6. Open in browser

    http://127.0.0.1:5000/


## 🗄️Database setup

Make sure your database has these tables:

```sql
CREATE TABLE expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT,
    category TEXT,
    amount REAL,
    description TEXT
);

CREATE TABLE budget (
    id INTEGER PRIMARY KEY,
    amount REAL
);
```

## ⚙️ How it works

You set a budget → add expenses → the app automatically calculates everything.

- If you overspend → it shows a warning 
- If you save well → it gives positive feedback 

## 💡 Why I built this

This project helped me learn:

- Understand the integration between frontend and backend systems  
- Build RESTful APIs using Flask  
- Manage and store data using SQLite  
- Gain hands-on experience in developing a full-stack application from scratch  

## 🚀 Future improvements

- Add charts for better visualization
- Add user login system
- Generate monthly reports
- Deploy the app online

## 🧑‍💻 Author

Chandana K


## ⭐ Final note

This is a beginner project, but a strong step toward full-stack development.
Feel free to explore and improve it 🚀
