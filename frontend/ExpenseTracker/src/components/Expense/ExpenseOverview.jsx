// // import React, { useEffect, useState } from "react";
// // import { LuPlus } from "react-icons/lu";
// // import CustomBarChart from "../charts/CustomBarChart";
// // import { prepareExpenseBarChartData } from "../../utils/helper";

// // const ExpenseOverview = ({ transactions, onAddExpense }) => {
// //   const [chartData, setChartData] = useState([]);

// //   useEffect(() => {
// //     const result = prepareExpenseBarChartData(transactions);
// //     setChartData(result);
// //   }, [transactions]);

// //   return (
// //     <div className="card">
// //       <div className="flex items-center justify-between">
// //         <div>
// //           <h5 className="text-lg">Expense Overview</h5>
// //           <p className="text-xs text-gray-400 mt-0.5">Track your spending habits and analyze your expenses over time.</p>
// //         </div>

// //         <button className="add-btn" onClick={onAddExpense}>
// //           <LuPlus className="text-lg" />
// //           Add Expense
// //         </button>
// //       </div>

// //       <div className="mt-10">
// //         <CustomBarChart />
// //       </div>
// //     </div>
// //   );
// // };

// // export default ExpenseOverview;

// import React, { useEffect, useState } from "react";
// import { LuPlus } from "react-icons/lu";
// import CustomBarChart from "../charts/CustomBarChart";
// import { prepareExpenseBarChartData } from "../../utils/helper";

// const ExpenseOverview = ({ transactions = [], onAddExpense }) => {
//   const [chartData, setChartData] = useState([]);

//   useEffect(() => {
//     // Prepare chart data whenever transactions change
//     const result = prepareExpenseBarChartData(transactions);
//     setChartData(result);
//   }, [transactions]);

//   return (
//     <div className="card">
//       {/* Header with title and Add button */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h5 className="text-lg">Expense Overview</h5>
//           <p className="text-xs text-gray-400 mt-0.5">Track your spending habits and analyze your expenses over time.</p>
//         </div>

//         <button className="add-btn flex items-center gap-1" onClick={onAddExpense}>
//           <LuPlus className="text-lg" />
//           Add Expense
//         </button>
//       </div>

//       {/* Bar chart */}
//       <div className="mt-10">
//         <CustomBarChart data={chartData} />
//       </div>
//     </div>
//   );
// };

// export default ExpenseOverview;

// import React, { useEffect, useState } from "react";
// import { LuPlus } from "react-icons/lu";
// import CustomBarChart from "../charts/CustomBarChart";
// import { prepareExpenseBarChartData } from "../../utils/helper";

// const ExpenseOverview = ({ transactions = [], onAddExpense }) => {
//   const [chartData, setChartData] = useState([]);

//   useEffect(() => {
//     // Prepare chart data with month labels
//     const result = prepareExpenseBarChartData(transactions);
//     console.log("Chart Data:", result);
//     setChartData(result);
//   }, [transactions]);

//   return (
//     <div className="card">
//       <div className="flex items-center justify-between">
//         <div>
//           <h5 className="text-lg">Expense Overview</h5>
//           <p className="text-xs text-gray-400 mt-0.5">Track your spending habits and analyze your expenses over time.</p>
//         </div>

//         <button className="add-btn flex items-center gap-1" onClick={onAddExpense}>
//           <LuPlus className="text-lg" />
//           Add Expense
//         </button>
//       </div>

//       <div className="mt-10">
//         <CustomBarChart data={chartData} />
//       </div>
//     </div>
//   );
// };

// export default ExpenseOverview;

import React, { useEffect, useState } from "react";
import { LuPlus } from "react-icons/lu";
import CustomBarChart from "../charts/CustomBarChart";
import { prepareExpenseBarChartData } from "../../utils/helper";

const ExpenseOverview = ({ transactions = [], onAddExpense }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (!transactions || transactions.length === 0) return;

    const result = prepareExpenseBarChartData(transactions);
    setChartData(result);
  }, [transactions]);

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <h5 className="text-lg">Expense Overview</h5>
          <p className="text-xs text-gray-400 mt-0.5">Track your spending habits and analyze your expenses over time.</p>
        </div>

        <button className="add-btn flex items-center gap-1" onClick={onAddExpense}>
          <LuPlus className="text-lg" />
          Add Expense
        </button>
      </div>

      <div className="mt-10">{chartData.length === 0 ? <p className="text-gray-400 text-sm text-center">No expense data to show</p> : <CustomBarChart data={chartData} />}</div>
    </div>
  );
};

export default ExpenseOverview;
