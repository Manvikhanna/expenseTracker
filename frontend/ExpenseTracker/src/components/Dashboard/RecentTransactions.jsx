// import React from "react";
// import moment from "moment";
// import { LuArrowRight, LuUtensils } from "react-icons/lu";
// import { IoMdDocument } from "react-icons/io";
// import TransactionInfoCard from "../Cards/TransactionInfoCard";

// const iconMap = {
//   LuUtensils,
//   IoMdDocument,
// };

// const sampleTransactions = [
//   {
//     _id: "1",
//     type: "expense",
//     category: "Food",
//     icon: "LuUtensils",
//     date: new Date().toISOString(),
//     amount: 25.99,
//   },
//   {
//     _id: "2",
//     type: "income",
//     source: "Freelance",
//     icon: "IoMdDocument",
//     date: new Date().toISOString(),
//     amount: 300,
//   },
// ];

// const RecentTransactions = ({ transactions = sampleTransactions, onSeeMore }) => {
//   return (
//     <div className="card">
//       <div className="flex items-center justify-between">
//         <h5 className="text-lg">Recent Transactions</h5>

//         <button className="card-btn" onClick={onSeeMore}>
//           See All <LuArrowRight className="text-base" />
//         </button>
//       </div>

//       <div className="mt-6">
//         {transactions?.length ? (
//           transactions
//             .slice(0, 5)
//             .map((item) => (
//               <TransactionInfoCard
//                 key={item._id}
//                 title={item.type === "expense" ? item.category : item.source}
//                 icon={iconMap[item.icon] || LuUtensils}
//                 date={moment(item.date).format("Do MMM YYYY")}
//                 amount={item.amount}
//                 type={item.type}
//                 hideDeleteBtn
//               />
//             ))
//         ) : (
//           <p className="text-sm text-gray-500">No transactions to display.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default RecentTransactions;

import React from "react";
import moment from "moment";
import { LuArrowRight, LuUtensils } from "react-icons/lu";
import { IoMdDocument } from "react-icons/io";
import TransactionInfoCard from "../Cards/TransactionInfoCard";

// Map source/type strings to icons
const iconMap = {
  Food: <LuUtensils />,
  Freelance: <IoMdDocument />,
  default: <LuUtensils />,
};

const RecentTransactions = ({ transactions = [], onSeeMore }) => {
  // Take last 5 transactions
  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Recent Transactions</h5>
        <button className="card-btn" onClick={onSeeMore}>
          See All <LuArrowRight className="text-base" />
        </button>
      </div>

      <div className="mt-6">
        {recentTransactions.length > 0 ? (
          recentTransactions.map((item) => (
            <TransactionInfoCard
              key={item._id}
              title={item.type === "expense" ? item.category : item.source || "Other"}
              icon={iconMap[item.category || item.source] || iconMap.default}
              date={moment(item.date).format("Do MMM YYYY")}
              amount={item.amount || 0}
              type={item.type}
              hideDeleteBtn
            />
          ))
        ) : (
          <p className="text-sm text-gray-500">No transactions to display.</p>
        )}
      </div>
    </div>
  );
};

export default RecentTransactions;
