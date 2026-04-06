import { useContext } from "react";
import { AppContext } from "../context/AppContext";

import DashboardCards from "../components/DashboardCards";
import Charts from "../components/Charts";
import TransactionsTable from "../components/TransactionsTable";
import RoleSwitcher from "../components/RoleSwitcher";
import Insights from "../components/Insights";
import AddTransaction from "../components/AddTransaction";

const Dashboard = () => {
  const { role } = useContext(AppContext);

  return (
    <div className="container">
      <h1>Finance Dashboard</h1>

      {/* Role Selector */}
      <RoleSwitcher />

      {/* Show only for Admin */}
      {role === "admin" && <AddTransaction />}

      {/* Dashboard Sections */}
      <DashboardCards />
      <Charts />
      <TransactionsTable />
      <Insights />
    </div>
  );
};

export default Dashboard;