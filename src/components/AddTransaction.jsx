import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";

const AddTransaction = () => {
  const { addTransaction } = useContext(AppContext);

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.date || !form.amount || !form.category) return;

    addTransaction({
      ...form,
      amount: Number(form.amount),
    });

    setForm({
      date: "",
      amount: "",
      category: "",
      type: "expense",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="date" name="date" value={form.date} onChange={handleChange} />
      <input type="number" name="amount" value={form.amount} onChange={handleChange} placeholder="Amount" />
      <input type="text" name="category" value={form.category} onChange={handleChange} placeholder="Category" />

      <select name="type" value={form.type} onChange={handleChange}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <button type="submit">Add</button>
    </form>
  );
};

export default AddTransaction;