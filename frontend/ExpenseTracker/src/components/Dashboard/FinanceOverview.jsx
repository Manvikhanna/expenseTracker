// import React from "react";
// import CustomPieChart from "../Charts/CustomPieChart";

// const COLORS = ["#875CFF", "#FAC237", "#FF6900"];

// const FinanceOverview = () => {
//   // Example/test data
//   const totalBalance = 5300;
//   const totalIncome = 5600;
//   const totalExpense = 300;

//   const balanceData = [
//     { name: "Total Balance", amount: totalBalance },
//     { name: "Total Expenses", amount: totalExpense },
//     { name: "Total Income", amount: totalIncome },
//   ];

//   return (
//     <div className="card">
//       <div className="flex items-center justify-between mb-4">
//         <h5 className="text-lg font-semibold">Financial Overview</h5>
//       </div>

//       <CustomPieChart data={balanceData} label="Total Balance" totalAmount={`$${totalBalance}`} colors={COLORS} showTextAnchor />
//     </div>
//   );
// };

// export default FinanceOverview;

import React from "react";
import CustomPieChart from "../Charts/CustomPieChart";

const COLORS = ["#875CFF", "#FAC237", "#FF6900"];

const FinanceOverview = ({ totalBalance = 0, totalIncome = 0, totalExpense = 0 }) => {
  // Prepare data for the pie chart dynamically
  const balanceData = [
    { name: "Total Balance", amount: totalBalance },
    { name: "Total Expenses", amount: totalExpense },
    { name: "Total Income", amount: totalIncome },
  ];

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h5 className="text-lg font-semibold">Financial Overview</h5>
      </div>

      <CustomPieChart data={balanceData} label="Total Balance" totalAmount={`$${totalBalance}`} colors={COLORS} showTextAnchor />
    </div>
  );
};

export default FinanceOverview;
