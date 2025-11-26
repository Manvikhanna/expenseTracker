// import React from "react";
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts";
// // import CustomTooltip from "./customTooltip";

// const CustomBarChart = ({ data }) => {
//   const getBarColor = (index) => {
//     return index % 2 === 0 ? "#875cf5" : "#cfbfbf";
//   };

//   const CustomTooltip = ({ active, payload }) => {
//     if (active && payload && payload.length) {
//       return (
//         <div className="bg-white shadow-md rounded-lg p-2 border border-gray-300">
//           <p className="text-xs font-semibold text-purple-800 mb-1">{payload[0].payload.category} </p>
//           <span className="text-sm text-gray-600">
//             Amount: <span className="text-sm font-medium text-gray-700">${payload[0].payload.amount}</span>
//           </span>
//         </div>
//       );
//     }
//     return null;
//   };

//   return (
//     <div className="bg-white mt-6">
//       <ResponsiveContainer width="100%" height={300}>
//         <BarChart data={data}>
//           <CartesianGrid stroke="none" />

//           <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#555" }} />
//           <YAxis tick={{ fontSize: 12, fill: "#555" }} stroke="none" />

//           <Tooltip content={<CustomTooltip />} />

//           <Bar dataKey="amount" fill="#FF8042" radius={[10, 10, 0, 0]} activeDot={{ r: 8, fill: "yellow" }} activeStyle={{ fill: "green" }}>
//             {data.map((entry, index) => (
//               <Cell key={index} fill={getBarColor(index)} />
//             ))}
//           </Bar>
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };

// export default CustomBarChart;

import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

// Default fallback data
const fallbackData = [
  { month: "Jan", amount: 400, category: "Rent" },
  { month: "Feb", amount: 300, category: "Groceries" },
  { month: "Mar", amount: 500, category: "Utilities" },
  { month: "Apr", amount: 250, category: "Transport" },
  { month: "May", amount: 450, category: "Subscriptions" },
];

const CustomBarChart = ({ data = fallbackData }) => {
  const getBarColor = (index) => {
    return index % 2 === 0 ? "#875cf5" : "#cfbfbf";
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white shadow-md rounded-lg p-2 border border-gray-300">
          <p className="text-xs font-semibold text-purple-800 mb-1">{payload[0].payload.category || payload[0].payload.source}</p>
          <span className="text-sm text-gray-600">
            Amount: <span className="text-sm font-medium text-gray-700">${payload[0].payload.amount}</span>
          </span>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white mt-6 p-4 rounded-lg shadow">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid stroke="none" />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#555" }} />
          <YAxis tick={{ fontSize: 12, fill: "#555" }} stroke="none" />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="amount" radius={[10, 10, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={index} fill={getBarColor(index)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomBarChart;
