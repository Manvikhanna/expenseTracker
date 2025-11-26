import React, { useState, useEffect } from "react";
import TransactionInfoCard from "../Cards/TransactionInfoCard";
import moment from "moment";
import { LuDownload } from "react-icons/lu";
import Modal from "../Modal";
import DeleteAlert from "../DeleteAlert";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apiPath";

const IncomeList = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({ show: false, data: null });

  // Fetch income from backend
  const fetchIncomes = async () => {
    try {
      const res = await axiosInstance.get(API_PATHS.INCOME.GET_ALL_INCOME);
      if (res.data && Array.isArray(res.data)) {
        setTransactions(res.data);
        localStorage.setItem("incomes", JSON.stringify(res.data)); // keep localStorage in sync
      }
    } catch (err) {
      console.error("Failed to fetch incomes:", err);
      // fallback to localStorage if backend fails
      const storedIncomes = JSON.parse(localStorage.getItem("incomes")) || [];
      setTransactions(storedIncomes);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncomes();
  }, []);

  // Handle Delete Income
  const handleDelete = (id) => setOpenDeleteAlert({ show: true, data: id });

  const deleteIncome = async (id) => {
    try {
      await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(id));
      const updated = transactions.filter((item) => item._id !== id);
      setTransactions(updated);
      localStorage.setItem("incomes", JSON.stringify(updated));
      setOpenDeleteAlert({ show: false, data: null });
    } catch (err) {
      console.error("Failed to delete income:", err);
    }
  };

  // Download as CSV
  const handleDownload = () => {
    const csvContent = transactions.map((t) => `${t.source},${t.amount},${t.date},${t.icon || ""}`).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "income_data.csv";
    link.click();
  };

  if (loading) return <p>Loading incomes...</p>;

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Income Sources</h5>
        <button className="card-btn" onClick={handleDownload}>
          <LuDownload className="text-base" /> Download
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 mt-4">
        {transactions.length > 0 ? (
          transactions.map((income) => (
            <TransactionInfoCard
              key={income._id}
              title={income.source} // ✅ Make sure backend returns 'source'
              icon={income.icon || "💰"}
              date={moment(income.date).format("Do MMM YYYY")}
              amount={income.amount}
              type="income"
              onDelete={() => handleDelete(income._id)}
            />
          ))
        ) : (
          <p className="mt-4 text-gray-500">No income records available.</p>
        )}
      </div>

      <Modal isOpen={openDeleteAlert.show} onClose={() => setOpenDeleteAlert({ show: false, data: null })} title="Delete Income">
        <DeleteAlert content="Are you sure you want to delete this income?" onDelete={() => deleteIncome(openDeleteAlert.data)} />
      </Modal>
    </div>
  );
};

export default IncomeList;
