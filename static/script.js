//SETBUDGET
async function setBudget() {
    let amount = parseFloat(document.getElementById("budget").value);

    await fetch("/set_budget", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({amount})
    });

    loadDashboard();
    loadExpenses();   
}
// Add Expenses
async function addExpense() {
    let data = {
        date: document.getElementById("date").value,
        category: document.getElementById("category").value,
        amount: parseFloat(document.getElementById("amount").value),
        description: document.getElementById("description").value
    };

    await fetch("/add_expense", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });

    loadDashboard();
    loadExpenses();   
}
//LoadDashboard
async function loadDashboard() {
    let res = await fetch("/dashboard");
    let data = await res.json();

    let summaryDiv = document.getElementById("summary");

    let advice = "";

    if (data.total > 30000) {
        advice = "⚠ You are spending too much this month!";
    } else if (data.remaining > 10000) {
        advice = "👍 Good job! You are saving well.";
    } else {
        advice = "⚡ Keep tracking your expenses carefully.";
    }

    summaryDiv.innerHTML = `
        <div style="
            display:flex;
            justify-content:space-around;
            background:#f4f6f8;
            padding:15px;
            border-radius:10px;
            text-align:center;
        ">
            <div>
                <p style="margin:0; font-size:14px;">Total Spent</p>
                <h2 style="color:red; margin:5px 0;">₹${data.total}</h2>
            </div>
            <div>
                <p style="margin:0; font-size:14px;">Remaining</p>
                <h2 style="color:green; margin:5px 0;">₹${data.remaining}</h2>
            </div>
        </div>

        <div style="margin-top:10px; text-align:center;">
            ${
                data.alert 
                ? `<p style="color:red;"><b>⚠ Budget Exceeded by ₹${data.exceeded}</b></p>`
                : `<p style="color:green;"><b>✔ Within Budget</b></p>`
            }
            <p><b>${advice}</b></p>
        </div>
    `;
}

// Load Expenses
async function loadExpenses() {
    let res = await fetch("/expenses");
    let data = await res.json();

    let table = document.getElementById("expenseTable");
    table.innerHTML = "";

    data.forEach(exp => {
        let row = `
            <tr>
                <td>${exp.date}</td>
                <td>${exp.category}</td>
                <td>₹${exp.amount}</td>
                <td>${exp.description}</td>
            </tr>
        `;
        table.innerHTML += row;
    });
}
window.onload = function () {
    loadDashboard();
    loadExpenses();
};