import React, { useState } from "react";

export default function TransactionForm({ addTransaction }) {

  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("Income");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    if (
      amount === "" ||
      description === "" ||
      date === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    addTransaction({
      amount,
      description,
      type,
      category,
      date
    });

    setAmount("");
    setDescription("");
    setType("Income");
    setCategory("Food");
    setDate("");

  };

  return (

    <form
      onSubmit={handleSubmit}
      className="transaction-form"
    >

      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e)=>setAmount(e.target.value)}
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e)=>setDescription(e.target.value)}
      />

      <select
        value={type}
        onChange={(e)=>setType(e.target.value)}
      >

        <option>Income</option>
        <option>Expense</option>

      </select>

      <select
        value={category}
        onChange={(e)=>setCategory(e.target.value)}
      >

        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Salary</option>
        <option>Bills</option>
        <option>Health</option>
        <option>Other</option>

      </select>

      <input
        type="date"
        value={date}
        onChange={(e)=>setDate(e.target.value)}
      />

      <button type="submit">

        Add Transaction

      </button>

    </form>

  );
}