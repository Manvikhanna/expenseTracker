// // import React, { useEffect, useState } from "react";
// // import CustomPieChart from "../Charts/CustomPieChart";

// // const COLORS = ["#875CF5", "#FA2C37", "#FF6900", "#4f39f6"];

// // const RecentIncomeWithChart = ({ data, totalIncome }) => {
// //   const [chartData, setChartData] = useState([]);

// //   const prepareChartData = () => {
// //     const dataArr = data?.map((item) => ({
// //       name: item?.source,
// //       amount: item?.amount,
// //     }));

// //     setChartData(dataArr);
// //   };

// //   useEffect(() => {
// //     prepareChartData();
// //   }, []);

// //   return (
// //     <div className="card">
// //       <div className="flex items-center justify-between">
// //         <h5 className="text-lg">Last 60 Days Income</h5>
// //       </div>

// //       <CustomPieChart data={chartData} label="Total Income" totalAmount={`$${totalIncome}`} showTextAnchor colors={COLORS} />
// //     </div>
// //   );
// // };

// // export default RecentIncomeWithChart;

// import React, { useEffect, useState } from "react";
// import CustomPieChart from "../Charts/CustomPieChart";

// const COLORS = ["#875CF5", "#FA2C37", "#FF6900", "#4f39f6"];

// const RecentIncomeWithChart = () => {
//   const [chartData, setChartData] = useState([]);
//   const [totalIncome, setTotalIncome] = useState(0);

//   // Hardcoded example data
//   const exampleData = [
//     { source: "Freelancing", amount: 1200 },
//     { source: "Salary", amount: 2500 },
//     { source: "Investments", amount: 800 },
//     { source: "Side Hustle", amount: 400 },
//   ];

//   const prepareChartData = () => {
//     const dataArr = exampleData.map((item) => ({
//       name: item.source,
//       amount: item.amount,
//     }));

//     setChartData(dataArr);

//     // Calculate total income
//     const total = dataArr.reduce((sum, item) => sum + item.amount, 0);
//     setTotalIncome(total);
//   };

//   useEffect(() => {
//     prepareChartData();
//   }, []);

//   return (
//     <div className="card">
//       <div className="flex items-center justify-between">
//         <h5 className="text-lg">Last 60 Days Income</h5>
//       </div>

//       <CustomPieChart data={chartData} label="Total Income" totalAmount={`$${totalIncome}`} showTextAnchor colors={COLORS} />
//     </div>
//   );
// };

// export default RecentIncomeWithChart;

import React, { useEffect, useState } from "react";
import CustomPieChart from "../Charts/CustomPieChart";

const COLORS = ["#875CF5", "#FA2C37", "#FF6900", "#4f39f6"];

const RecentIncomeWithChart = ({ data = [], totalIncome = 0 }) => {
  const [chartData, setChartData] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (!data || data.length === 0) {
      setChartData([]);
      setTotal(0);
      return;
    }

    // Prepare data for Pie Chart
    const chartArr = data.map((item) => ({
      name: item.source || "Other",
      amount: Number(item.amount) || 0,
    }));

    setChartData(chartArr);

    // Calculate total dynamically if not passed
    const totalAmount = chartArr.reduce((sum, item) => sum + item.amount, 0);
    setTotal(totalAmount);
  }, [data]);

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Last 60 Days Income</h5>
      </div>

      <CustomPieChart data={chartData} label="Total Income" totalAmount={`$${total}`} showTextAnchor colors={COLORS} />
    </div>
  );
};

export default RecentIncomeWithChart;
