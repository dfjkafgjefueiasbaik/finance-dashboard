import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Insights = () => {
  const { transactions } = useContext(AppContext);

  const categoryTotal = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      if (!categoryTotal[t.category]) {
        categoryTotal[t.category] = 0;
      }
      categoryTotal[t.category] += t.amount;
    }
  });

  let highestCategory = "";
  let max = 0;

  for (let key in categoryTotal) {
    if (categoryTotal[key] > max) {
      max = categoryTotal[key];
      highestCategory = key;
    }
  }

  return (
    <div className="insights">
      <h3>Insights</h3>
      <p>Highest Spending Category: {highestCategory}</p>
    </div>
  );
};

export default Insights;