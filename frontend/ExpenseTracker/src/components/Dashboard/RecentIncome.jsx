// import { LuArrowRight } from "react-icons/lu";
// import TransactionInfoCard from "../Cards/TransactionInfoCard";
// import moment from "moment";
// import { FaLaptopCode } from "react-icons/fa6";
// import { IoCashOutline } from "react-icons/io5";
// import { FaOpencart } from "react-icons/fa";
// import { GiRapidshareArrow } from "react-icons/gi";
// import { GiTeacher } from "react-icons/gi";

// const RecentIncome = ({ onSeeMore }) => {
//   // Hardcoded example transactions
//   const transactions = [
//     {
//       _id: "1",
//       source: "Freelance Work",
//       icon: <FaLaptopCode />,
//       date: "2025-04-10",
//       amount: 1200,
//     },
//     {
//       _id: "2",
//       source: "Salary",
//       icon: <IoCashOutline />,
//       date: "2025-04-01",
//       amount: 3000,
//     },
//     {
//       _id: "3",
//       source: "Selling Art",
//       icon: <FaOpencart />,
//       date: "2025-03-25",
//       amount: 450,
//     },
//     {
//       _id: "4",
//       source: "Dividends",
//       icon: <GiRapidshareArrow />,
//       date: "2025-03-20",
//       amount: 200,
//     },
//     {
//       _id: "5",
//       source: "Tutoring",
//       icon: <GiTeacher />,
//       date: "2025-03-15",
//       amount: 150,
//     },
//   ];

//   return (
//     <div className="card">
//       <div className="flex items-center justify-between">
//         <h5 className="text-lg">Income</h5>
//         <button className="card-btn" onClick={onSeeMore}>
//           See All <LuArrowRight className="text-base" />
//         </button>
//       </div>

//       <div className="mt-6">
//         {transactions.slice(0, 5).map((item) => (
//           <TransactionInfoCard key={item._id} title={item.source} icon={item.icon} date={moment(item.date).format("Do MMM YYYY")} amount={item.amount} type="income" hideDeleteBtn />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default RecentIncome;

import { LuArrowRight } from "react-icons/lu";
import TransactionInfoCard from "../Cards/TransactionInfoCard";
import moment from "moment";
import { FaLaptopCode } from "react-icons/fa6";
import { IoCashOutline } from "react-icons/io5";
import { FaOpencart } from "react-icons/fa";
import { GiRapidshareArrow, GiTeacher } from "react-icons/gi";

const iconMap = {
  "Freelance Work": <FaLaptopCode />,
  Salary: <IoCashOutline />,
  "Selling Art": <FaOpencart />,
  Dividends: <GiRapidshareArrow />,
  Tutoring: <GiTeacher />,
  default: <IoCashOutline />,
};

const RecentIncome = ({ transactions = [], onSeeMore }) => {
  // Take only last 5 items
  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Income</h5>
        <button className="card-btn" onClick={onSeeMore}>
          See All <LuArrowRight className="text-base" />
        </button>
      </div>

      <div className="mt-6">
        {recentTransactions.length > 0 ? (
          recentTransactions.map((item) => (
            <TransactionInfoCard
              key={item._id}
              title={item.source || "Other"}
              icon={iconMap[item.source] || iconMap.default}
              date={moment(item.date).format("Do MMM YYYY")}
              amount={item.amount || 0}
              type="income"
              hideDeleteBtn
            />
          ))
        ) : (
          <p className="text-gray-500">No income records available.</p>
        )}
      </div>
    </div>
  );
};

export default RecentIncome;
