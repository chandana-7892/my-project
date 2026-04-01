from flask import Flask, render_template, request, jsonify
import sqlite3

app = Flask(__name__)

def get_db():
    return sqlite3.connect("database.db")

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/add_expense", methods=["POST"])
def add_expense():
    data = request.json
    conn = get_db()
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO expenses (date, category, amount, description) VALUES (?,?,?,?)",
        (data["date"], data["category"], data["amount"], data["description"])
    )
    conn.commit()
    conn.close()
    return jsonify({"status": "success"})

@app.route("/set_budget", methods=["POST"])
def set_budget():
    amount = request.json["amount"]
    conn = get_db()
    cur = conn.cursor()
    cur.execute("DELETE FROM budget")
    cur.execute("INSERT INTO budget (id, amount) VALUES (1, ?)", (amount,))
    conn.commit()
    conn.close()
    return jsonify({"status": "budget_set"})

@app.route("/dashboard")
def dashboard():
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT SUM(amount) FROM expenses")
    total_expense = cur.fetchone()[0] or 0
    cur.execute("SELECT amount FROM budget WHERE id=1")
    row = cur.fetchone()
    if not row:
        conn.close()
        return jsonify({
            "total": total_expense,
            "budget": 0,
            "remaining": 0,
            "exceeded": 0,
            "alert": False
        })
    budget = row[0] 

    remaining = budget - total_expense
    exceeded = 0

    if remaining < 0:
        exceeded = abs(remaining)
        remaining = 0

    alert = total_expense > budget

    conn.close()

    return jsonify({
        "total": total_expense,
        "budget": budget,
        "remaining": remaining,
        "exceeded": exceeded,
        "alert": alert
    })


@app.route("/expenses")
def get_expenses():
    conn = get_db()
    cur = conn.cursor()
    cur.execute("""
        SELECT date, category, amount, description
        FROM expenses
        ORDER BY date DESC
    """)
    rows = cur.fetchall()
    conn.close()

    expenses = []
    for r in rows:
        expenses.append({
            "date": r[0],
            "category": r[1],
            "amount": r[2],
            "description": r[3]
        })

    return jsonify(expenses)


if __name__ == "__main__":
    app.run(debug=True)