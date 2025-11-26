// import React, { useEffect, useState } from "react";
// // import IncomeOverview from "../../components/Income/IncomeOverview";
// import DashboardLayout from "../../components/layouts/DashboardLayout";
// import IncomeOverview from "../../components/Income/IncomeOverview";
// import axiosInstance from "../../utils/axiosinstance";
// import { API_PATHS } from "../../utils/apiPath";
// import Modal from "../../components/Modal";
// import AddIncomeForm from "../../components/Income/AddIncomeForm";
// import toast from "react-hot-toast";
// import IncomeList from "../../components/Income/IncomeList";
// import DeleteAlert from "../../components/DeleteAlert";

// const Income = () => {
//   const [incomeData, setIncomeData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [openDeleteAlert, setOpenDeleteAlert] = useState({
//     show: false,
//     data: null,
//   });

//   const [openAddIncomeModal, setOpenAddIncomeModal] = useState(false);

//   useEffect(() => {
//     const localData = JSON.parse(localStorage.getItem("incomes")) || [];
//     setIncomeData(localData);
//   }, []);

//   //Income details
//   // Get All Income Details
//   const fetchIncomeDetails = async () => {
//     if (loading) return;

//     setLoading(true);

//     try {
//       const response = await axiosInstance.get(`${API_PATHS.INCOME.GET_ALL_INCOME}`);

//       if (response.data) {
//         setIncomeData(response.data);
//       }
//     } catch (error) {
//       console.log("Something went wrong. Please try again.", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleAddIncome = async (income) => {
//     const { source, amount, date, icon } = income;

//     if (!source.trim()) return toast.error("Source required");
//     if (!amount || amount <= 0) return toast.error("Amount invalid");
//     if (!date) return toast.error("Date required");

//     try {
//       await axiosInstance.post(API_PATHS.INCOME.ADD_INCOME, {
//         source,
//         amount,
//         date,
//         icon,
//       });

//       toast.success("Income added");
//       setOpenAddIncomeModal(false);
//       fetchIncomeDetails(); // ⬅ refresh data from backend
//     } catch (error) {
//       console.log("Error adding income:", error);
//       toast.error("Failed to save");
//     }
//   };

//   //Delete Income
//   const deleteIncome = async (id) => {
//     try {
//       await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(id));
//       setOpenDeleteAlert({ show: false, data: null });
//       toast.success("Income details deleted successfully!");
//       fetchIncomeDetails();
//     } catch (error) {
//       console.error("Error deleting income:", error.response?.data?.message || error.message);
//     }
//   };

//   //handle download income details
//   const handleDownloadIncomeDetails = async () => {};

//   return (
//     <DashboardLayout activeMenu="Income">
//       <div className="my-5 mx-auto">
//         <div className="grid grid-cols-1 gap-6">
//           <div className="">
//             <IncomeOverview transactions={incomeData} onAddIncome={() => setOpenAddIncomeModal(true)} />
//           </div>
//           <IncomeList
//             transactions={incomeData}
//             onDelete={(id) => {
//               setOpenDeleteAlert({ show: true, data: id });
//             }}
//             onDownload={handleDownloadIncomeDetails}
//           />
//         </div>
//         <Modal isOpen={openAddIncomeModal} onClose={() => setOpenAddIncomeModal(false)} title="Add Income">
//           <AddIncomeForm onAddIncome={handleAddIncome} />
//         </Modal>

//         <Modal isOpen={openDeleteAlert.show} onClose={() => setOpenDeleteAlert({ show: false, data: null })} title="Delete Income">
//           <DeleteAlert content="Are you sure you want to delete this income?" onDelete={() => deleteIncome(openDeleteAlert.data)} />
//         </Modal>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default Income;

import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import IncomeOverview from "../../components/Income/IncomeOverview";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apiPath";
import Modal from "../../components/Modal";
import AddIncomeForm from "../../components/Income/AddIncomeForm";
import toast from "react-hot-toast";
import IncomeList from "../../components/Income/IncomeList";
import DeleteAlert from "../../components/DeleteAlert";

const Income = () => {
  const [incomeData, setIncomeData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({ show: false, data: null });
  const [openAddIncomeModal, setOpenAddIncomeModal] = useState(false);
  const [editIncome, setEditIncome] = useState(null); // for editing

  useEffect(() => {
    fetchIncomeDetails();
  }, []);

  // Fetch all incomes from backend
  const fetchIncomeDetails = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axiosInstance.get(API_PATHS.INCOME.GET_ALL_INCOME);
      if (response.data) {
        setIncomeData(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch incomes:", error);
      toast.error("Failed to fetch incomes");
    } finally {
      setLoading(false);
    }
  };

  // Add or update income
  const handleAddOrUpdateIncome = async (income) => {
    const { _id, source, amount, date, icon } = income;

    if (!source.trim()) return toast.error("Source required");
    if (!amount || amount <= 0) return toast.error("Amount invalid");
    if (!date) return toast.error("Date required");

    try {
      if (_id) {
        // Update income
        await axiosInstance.put(API_PATHS.INCOME.UPDATE_INCOME(_id), { source, amount, date, icon });
        toast.success("Income updated");
      } else {
        // Add new income
        await axiosInstance.post(API_PATHS.INCOME.ADD_INCOME, { source, amount, date, icon });
        toast.success("Income added");
      }

      setOpenAddIncomeModal(false);
      setEditIncome(null);
      fetchIncomeDetails();
    } catch (error) {
      console.error("Error saving income:", error);
      toast.error("Failed to save income");
    }
  };

  // Delete income
  const deleteIncome = async (id) => {
    try {
      await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(id));
      setOpenDeleteAlert({ show: false, data: null });
      toast.success("Income deleted successfully!");
      fetchIncomeDetails();
    } catch (error) {
      console.error("Error deleting income:", error.response?.data?.message || error.message);
      toast.error("Failed to delete income");
    }
  };

  // Optional: download incomes (you can implement Excel export)
  const handleDownloadIncomeDetails = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.INCOME.DOWNLOAD_INCOME, { responseType: "blob" });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "income_details.xlsx");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Failed to download incomes:", error);
      toast.error("Failed to download incomes");
    }
  };

  return (
    <DashboardLayout activeMenu="Income">
      <div className="my-5 mx-auto">
        <div className="grid grid-cols-1 gap-6">
          <IncomeOverview
            transactions={incomeData}
            onAddIncome={() => {
              setEditIncome(null);
              setOpenAddIncomeModal(true);
            }}
          />
          <IncomeList
            transactions={incomeData}
            onDelete={(id) => setOpenDeleteAlert({ show: true, data: id })}
            onDownload={handleDownloadIncomeDetails}
            onEdit={(income) => {
              setEditIncome(income);
              setOpenAddIncomeModal(true);
            }}
          />
        </div>

        <Modal
          isOpen={openAddIncomeModal}
          onClose={() => {
            setOpenAddIncomeModal(false);
            setEditIncome(null);
          }}
          title={editIncome ? "Edit Income" : "Add Income"}
        >
          <AddIncomeForm onAddIncome={handleAddOrUpdateIncome} defaultValues={editIncome || {}} />
        </Modal>

        <Modal isOpen={openDeleteAlert.show} onClose={() => setOpenDeleteAlert({ show: false, data: null })} title="Delete Income">
          <DeleteAlert content="Are you sure you want to delete this income?" onDelete={() => deleteIncome(openDeleteAlert.data)} />
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default Income;
