// import React, { useEffect, useState } from "react";
// import { prepareExpenseBarChartData } from "../../utils/helper";
// import CustomBarChart from "../Charts/CustomBarChart";

// const Last30DaysExpenses = ({ data }) => {
//   const [chartData, setChartData] = useState([]);

//   useEffect(() => {
//     const result = prepareExpenseBarChartData(data);
//     setChartData(result);
//     return () => {};
//   }, [data]);

//   return (
//     <div className="card col-span-1">
//       <div className="flex items-center justify-between">
//         <h5 className="text-lg">Last 30 Days Expenses</h5>
//       </div>

//       <CustomBarChart data={chartData} />
//     </div>
//   );
// };

// export default Last30DaysExpenses;

import React, { useEffect, useState } from "react";
import { prepareExpenseBarChartData } from "../../utils/helper";
import CustomBarChart from "../Charts/CustomBarChart";

const Last30DaysExpenses = ({ data }) => {
  const [chartData, setChartData] = useState([]);

  // Hardcoded example data (expenses from last 30 days)
  const hardcodedExpenses = [
    { date: "2025-04-12", amount: 200 },
    { date: "2025-04-13", amount: 150 },
    { date: "2025-04-14", amount: 300 },
    { date: "2025-04-15", amount: 250 },
    { date: "2025-04-16", amount: 100 },
    { date: "2025-04-17", amount: 220 },
    { date: "2025-04-18", amount: 180 },
    { date: "2025-04-19", amount: 320 },
    { date: "2025-04-20", amount: 400 },
    { date: "2025-04-21", amount: 280 },
  ];

  useEffect(() => {
    const inputData = data && data.length > 0 ? data : hardcodedExpenses;
    const result = prepareExpenseBarChartData(inputData);
    setChartData(result);
  }, [data]);

  return (
    <div className="card col-span-1">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Last 30 Days Expenses</h5>
      </div>
      <CustomBarChart data={chartData} />
    </div>
  );
};

export default Last30DaysExpenses;
