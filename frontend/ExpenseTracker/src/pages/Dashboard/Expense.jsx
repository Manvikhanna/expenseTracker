// import React, { useEffect, useState } from "react";
// import DashboardLayout from "../../components/layouts/DashboardLayout";
// import toast from "react-hot-toast";
// import axiosInstance from "../../utils/axiosinstance";
// import { API_PATHS } from "../../utils/apiPath";
// import ExpenseOverview from "../../components/Expense/ExpenseOverview";
// import ExpenseList from "../../components/Expense/ExpenseList";
// import Modal from "../../components/Modal";
// import AddExpenseForm from "../../components/Expense/AddExpenseForm";
// import DeleteAlert from "../../components/DeleteAlert";

// const Expense = () => {
//   const [expenseData, setExpenseData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [openDeleteAlert, setOpenDeleteAlert] = useState({
//     show: false,
//     data: null,
//   });

//   const [openAddExpenseModal, setOpenAddExpenseModal] = useState(false);

//   useEffect(() => {
//     const localData = JSON.parse(localStorage.getItem("incomes")) || [];
//     setExpenseData(localData);
//   }, []);

//   //Income details
//   // Get All Income Details
//   const fetchExpenseDetails = async () => {
//     if (loading) return;

//     setLoading(true);

//     try {
//       const response = await axiosInstance.get(`${API_PATHS.EXPENSE.GET_ALL_EXPENSE}`);

//       if (response.data) {
//         setExpenseData(response.data);
//       }
//     } catch (error) {
//       console.log("Something went wrong. Please try again.", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // const handleAddExpense = (expense) => {
//   //   const { category, amount, date, icon } = expense;

//   //   // Validation
//   //   if (!category.trim()) {
//   //     toast.error("Source is required.");
//   //     return;
//   //   }

//   //   if (!amount || isNaN(amount) || Number(amount) <= 0) {
//   //     toast.error("Amount should be a valid number greater than 0.");
//   //     return;
//   //   }

//   //   if (!date) {
//   //     toast.error("Date is required.");
//   //     return;
//   //   }

//   //   try {
//   //     const newExpense = {
//   //       _id: Date.now(), // Generate a temporary ID
//   //       category,
//   //       amount,
//   //       date,
//   //       icon,
//   //     };

//   //     // Get existing expense from localStorage
//   //     const existingIncomes = JSON.parse(localStorage.getItem("expense")) || [];

//   //     // Add new expense
//   //     const updatedExpense = [newExpense, ...existingIncomes];

//   //     // Save to localStorage
//   //     localStorage.setItem("expense", JSON.stringify(updatedExpense));

//   //     // Update state/UI
//   //     setExpenseData(updatedExpense);
//   //     setOpenAddExpenseModal(false);
//   //     toast.success("Expense added successfully");
//   //   } catch (error) {
//   //     console.error("LocalStorage Error:", error);
//   //     toast.error("Something went wrong while saving.");
//   //   }
//   // };

//   const handleAddExpense = async (expense) => {
//     const { category, amount, date, icon } = expense;

//     if (!category.trim()) return toast.error("Category required");
//     if (!amount || amount <= 0) return toast.error("Amount invalid");
//     if (!date) return toast.error("Date required");

//     try {
//       await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE, {
//         category,
//         amount,
//         date,
//         icon,
//       });

//       toast.success("Expense added");
//       setOpenAddExpenseModal(false);
//       fetchExpenseDetails(); // ⬅ reload fresh data
//     } catch (error) {
//       console.log("Error adding expense:", error);
//       toast.error("Failed to save");
//     }
//   };

//   const deleteExpense = async (id) => {
//     try {
//       await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(id));
//       setOpenDeleteAlert({ show: false, data: null });
//       toast.success("Income details deleted successfully!");
//       fetchExpenseDetails();
//     } catch (error) {
//       console.error("Error deleting income:", error.response?.data?.message || error.message);
//     }
//   };

//   const handleDownloadExpenseDetails = async () => {};

//   return (
//     <DashboardLayout activeMenu="Expense">
//       <div className="my-5 mx-auto">
//         <div className="grid grid-cols-1 gap-6">
//           <div className="">
//             <ExpenseOverview transaction={expenseData} onAddExpense={() => setOpenAddExpenseModal(true)} />
//           </div>
//           <ExpenseList
//             transactions={expenseData}
//             onDelete={(id) => {
//               setOpenDeleteAlert({ show: true, data: id });
//             }}
//             onDownload={handleDownloadExpenseDetails}
//           />
//         </div>
//         <Modal isOpen={openAddExpenseModal} onClose={() => setOpenAddExpenseModal(false)} title="Add Expense">
//           <AddExpenseForm onAddExpense={handleAddExpense} />
//         </Modal>

//         <Modal isOpen={openDeleteAlert.show} onClose={() => setOpenDeleteAlert({ show: false, data: null })} title="Delete Income">
//           <DeleteAlert content="Are you sure you want to delete this income?" onDelete={() => deleteExpense(openDeleteAlert.data)} />
//         </Modal>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default Expense;

import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import toast from "react-hot-toast";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import ExpenseOverview from "../../components/Expense/ExpenseOverview";
import ExpenseList from "../../components/Expense/ExpenseList";
import Modal from "../../components/Modal";
import AddExpenseForm from "../../components/Expense/AddExpenseForm";
import DeleteAlert from "../../components/DeleteAlert";

const Expense = () => {
  const [expenseData, setExpenseData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({ show: false, data: null });
  const [openAddExpenseModal, setOpenAddExpenseModal] = useState(false);

  // Fetch expenses from backend
  const fetchExpenseDetails = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axiosInstance.get(API_PATHS.EXPENSE.GET_ALL_EXPENSE);
      if (response.data) setExpenseData(response.data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
      toast.error("Failed to load expenses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenseDetails();
  }, []);

  // Add new expense
  const handleAddExpense = async (expense) => {
    const { category, amount, date, icon } = expense;
    if (!category.trim()) return toast.error("Category required");
    if (!amount || amount <= 0) return toast.error("Amount invalid");
    if (!date) return toast.error("Date required");

    try {
      await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE, { category, amount, date, icon });
      toast.success("Expense added");
      setOpenAddExpenseModal(false);
      fetchExpenseDetails();
    } catch (error) {
      console.error("Error adding expense:", error);
      toast.error("Failed to save expense");
    }
  };

  // Delete expense
  const deleteExpense = async (id) => {
    try {
      await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id));
      setOpenDeleteAlert({ show: false, data: null });
      toast.success("Expense deleted successfully!");
      fetchExpenseDetails();
    } catch (error) {
      console.error("Error deleting expense:", error);
      toast.error("Failed to delete expense");
    }
  };

  // CSV download handled in ExpenseList
  const handleDownloadExpenseDetails = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.EXPENSE.DOWNLOAD_EXPENSE, { responseType: "blob" });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "expenses.xlsx");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Error downloading expenses:", error);
      toast.error("Failed to download expenses");
    }
  };

  return (
    <DashboardLayout activeMenu="Expense">
      <div className="my-5 mx-auto">
        <div className="grid grid-cols-1 gap-6">
          <ExpenseOverview transactions={expenseData} onAddExpense={() => setOpenAddExpenseModal(true)} />
          <ExpenseList transactions={expenseData} onDelete={(id) => setOpenDeleteAlert({ show: true, data: id })} onDownload={handleDownloadExpenseDetails} />
        </div>

        <Modal isOpen={openAddExpenseModal} onClose={() => setOpenAddExpenseModal(false)} title="Add Expense">
          <AddExpenseForm onAddExpense={handleAddExpense} />
        </Modal>

        <Modal isOpen={openDeleteAlert.show} onClose={() => setOpenDeleteAlert({ show: false, data: null })} title="Delete Expense">
          <DeleteAlert content="Are you sure you want to delete this expense?" onDelete={() => deleteExpense(openDeleteAlert.data)} />
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default Expense;
