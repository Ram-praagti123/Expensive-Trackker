import React, { useState } from 'react'

function Expensive() {
    const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Income",
    date: "",
  });

  const [filterMonth, setFilterMonth] = useState("");
  const [transactions, setTransactions] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.amount || !form.date) return;

    const newTransaction = {
      id: Date.now(),
      ...form,
      amount: Number(form.amount),
    };

    setTransactions([...transactions, newTransaction]);
    setForm({ title: "", amount: "", category: "Income", date: "" });
  };

  // delete data
  const handleDelete = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };


  // filter by month
  const filteredTransactions = filterMonth
    ? transactions.filter((t) => t.date.slice(0, 7) === filterMonth)
    : transactions;


// Caluclations
  const income = filteredTransactions
    .filter((t) => t.category === "Income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = filteredTransactions
    .filter((t) => t.category === "Expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;
  return (
    <div style={{ maxWidth: "600px", margin: "auto", padding: "20px" }}>
      <h1>Expense Tracker</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>

        <input  type="text" name="title" placeholder="Title"  value={form.title}onChange={handleChange}/>
         
        <input  type="number"  name="amount"placeholder="Amount" value={form.amount}onChange={handleChange}  />
         
        <select name="category" value={form.category} onChange={handleChange}>
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>
        
         <input  type="date" name="date" value={form.date}  onChange={handleChange} />
          
        <button type="submit">Add</button>
      </form>


      {/* Filter */}
      <div style={{ marginBottom: "20px" }}>
        <label>Filter by Month: </label>
        <input type="month" value={filterMonth} onChange={(e) => setFilterMonth(e.target.value)} />
          
        <button onClick={() => setFilterMonth("")}>Clear</button>
      </div>

      {/* Summary */}
      <div style={{ marginBottom: "20px" }}>
        <h3>Summary</h3>
        <p>Total Income: {income}</p>
        <p>Total Expense: {expense}</p>
        <p>Current Balance: {balance}</p>
      </div>

      {/* Table */}
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Title</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredTransactions.map((t) => (
            <tr key={t.id}>
              <td>{t.title}</td>
              <td>{t.amount}</td>
              <td>{t.category}</td>
              <td>{t.date}</td>
              <td>
                <button onClick={() => handleDelete(t.id)}>❌ Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredTransactions.length === 0 && <p>No transactions found.</p>}
    </div>
  )
}

export default Expensive
