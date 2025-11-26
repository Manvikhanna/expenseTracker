// import React, { useState, useEffect } from "react";
// import TransactionInfoCard from "../Cards/TransactionInfoCard";
// import moment from "moment";
// import { LuDownload } from "react-icons/lu";
// import Modal from "../Modal";
// import DeleteAlert from "../DeleteAlert";

// const ExpenseList = () => {
//   // ✅ Hardcoded Expense Data
//   const hardcodedExpenses = [
//     {
//       _id: "1",
//       category: "Groceries",
//       icon: "🛒",
//       date: "2025-05-02",
//       amount: 1200,
//     },
//     {
//       _id: "2",
//       category: "Electricity Bill",
//       icon: "💡",
//       date: "2025-05-06",
//       amount: 900,
//     },
//   ];

//   const [expenses, setExpenses] = useState([]);
//   const [openDeleteAlert, setOpenDeleteAlert] = useState({
//     show: false,
//     data: null,
//   });

//   // ✅ Load from localStorage on mount, fallback to hardcoded data
//   useEffect(() => {
//     const storedExpenses = JSON.parse(localStorage.getItem("expense"));
//     if (storedExpenses && storedExpenses.length > 0) {
//       setExpenses(storedExpenses);
//     } else {
//       setExpenses(hardcodedExpenses); // Fallback
//     }
//   }, []);

//   // ✅ Handle Delete Expense
//   const handleDelete = (id) => {
//     setOpenDeleteAlert({
//       show: true,
//       data: id,
//     });
//   };

//   const deleteExpense = (id) => {
//     const updated = expenses.filter((item) => item._id !== id);
//     localStorage.setItem("expense", JSON.stringify(updated));
//     setExpenses(updated);
//     setOpenDeleteAlert({ show: false, data: null });
//   };

//   // ✅ Download expenses as CSV
//   const handleDownload = () => {
//     const csvContent = expenses.map((e) => `${e.source},${e.amount},${e.date},${e.icon}`).join("\n");

//     const blob = new Blob([csvContent], { type: "text/csv" });
//     const link = document.createElement("a");
//     link.href = URL.createObjectURL(blob);
//     link.download = "expense_data.csv";
//     link.click();
//   };

//   return (
//     <div className="card">
//       <div className="flex items-center justify-between">
//         <h5 className="text-lg">Expense List</h5>

//         <button className="card-btn" onClick={handleDownload}>
//           <LuDownload className="text-base" />
//           Download
//         </button>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2">
//         {expenses.length > 0 ? (
//           expenses.map((expense) => (
//             <TransactionInfoCard
//               key={expense._id}
//               title={expense.category}
//               icon={expense.icon}
//               date={moment(expense.date).format("Do MMM YYYY")}
//               amount={expense.amount}
//               type="expense"
//               onDelete={() => handleDelete(expense._id)}
//             />
//           ))
//         ) : (
//           <p className="mt-4 text-gray-500">No expense records available.</p>
//         )}
//       </div>

//       {/* Deletion Confirmation Modal */}
//       <Modal isOpen={openDeleteAlert.show} onClose={() => setOpenDeleteAlert({ show: false, data: null })} title="Delete Expense">
//         <DeleteAlert content="Are you sure you want to delete this expense?" onDelete={() => deleteExpense(openDeleteAlert.data)} />
//       </Modal>
//     </div>
//   );
// };

// export default ExpenseList;

import React from "react";
import TransactionInfoCard from "../Cards/TransactionInfoCard";
import moment from "moment";
import { LuDownload } from "react-icons/lu";

const ExpenseList = ({ transactions, onDelete, onDownload }) => {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Expense List</h5>
        <button className="card-btn" onClick={onDownload}>
          <LuDownload className="text-base" />
          Download
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {transactions && transactions.length > 0 ? (
          transactions.map((expense) => (
            <TransactionInfoCard
              key={expense._id}
              title={expense.category}
              icon={expense.icon || "💸"}
              date={moment(expense.date).format("Do MMM YYYY")}
              amount={expense.amount}
              type="expense"
              onDelete={() => onDelete(expense._id)}
            />
          ))
        ) : (
          <p className="mt-4 text-gray-500 col-span-2">No expense records available.</p>
        )}
      </div>
    </div>
  );
};

export default ExpenseList;
