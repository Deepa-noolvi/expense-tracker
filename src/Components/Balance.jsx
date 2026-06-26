import React from "react";

export default function Balance({ transactions }) {

    const income = transactions
        .filter((t) => t.type === "Income")
        .reduce((sum, t) => sum + Number(t.amount), 0);

    const expense = transactions
        .filter((t) => t.type === "Expense")
        .reduce((sum, t) => sum + Number(t.amount), 0);

    const balance = income - expense;

    return (

        <div className="balance">

            <h2>Current Balance</h2>

            <h1>₹{balance}</h1>

            <div className="summary">

                <div className="income-box">
                    <h3>Income</h3>
                    <p>₹{income}</p>
                </div>

                <div className="expense-box">
                    <h3>Expense</h3>
                    <p>₹{expense}</p>
                </div>

            </div>

        </div>

    );
}