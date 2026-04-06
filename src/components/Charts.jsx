import { PieChart, Pie, Cell } from "recharts";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Charts = () => {
  const { transactions } = useContext(AppContext);

  let income = 0;
  let expense = 0;

  transactions.forEach((t) => {
    if (t.type === "income") {
      income += t.amount;
    } else {
      expense += t.amount;
    }
  });

  const data = [
    { name: "Income", value: income },
    { name: "Expense", value: expense },
  ];

  return (
    <div className="chart-section">
      <PieChart width={300} height={300}>
        <Pie data={data} dataKey="value" outerRadius={100}>
          <Cell fill="#22c55e" />
          <Cell fill="#ef4444" />
        </Pie>
      </PieChart>
    </div>
  );
};

export default Charts;