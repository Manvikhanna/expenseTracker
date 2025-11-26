// import React, { useEffect, useState } from "react";
// import DashboardLayout from "../../components/layouts/DashboardLayout";
// import { useUserAuth } from "../../hooks/useUserAuth";
// import { useNavigate } from "react-router-dom";
// import axiosInstance from "../../utils/axiosinstance";
// import { API_PATHS } from "../../utils/apiPath";
// import InfoCards from "../../components/Cards/InfoCards";
// import { addThousandSeprator } from "../../utils/helper";
// import { IoMdCard } from "react-icons/io";
// import { LuHandCoins, LuWalletMinimal } from "react-icons/lu";
// import RecentTransactions from "../../components/Dashboard/RecentTransactions";
// import FinanceOverview from "../../components/Dashboard/FinanceOverview";
// import ExpenseTransactions from "../../components/Dashboard/ExpenseTransactions";
// import Last30DaysExpenses from "../../components/Dashboard/last30DaysExpense";
// import RecentIncomeWithChart from "../../components/Dashboard/RecentIncomeWithChart";
// import RecentIncome from "../../components/Dashboard/RecentIncome";

// const Home = () => {
//   console.log("Home rendered");
//   // useUserAuth();

//   const navigate = useNavigate();

//   const [dashboardDate, setDashboardDate] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const fetchDashboardData = async () => {
//     if (loading) return;

//     setLoading(true);

//     try {
//       const response = await axiosInstance.get(`${API_PATHS.DASHBOARD.GET_DATA}`);
//       if (response.data) {
//         setDashboardDate(response.data);
//       }
//     } catch (err) {
//       console.log("Something went wrong. Please try again", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDashboardData();
//     return () => {};
//   }, []);

//   return (
//     <DashboardLayout activeMenu="Dashboard">
//       <div className="my-5 mx-auto">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <InfoCards icon={<IoMdCard />} label="Total Balance" value={addThousandSeprator(dashboardDate?.totalBalance || 0)} color="bg-purple-600" />
//           <InfoCards icon={<LuWalletMinimal />} label="Total Income" value={addThousandSeprator(dashboardDate?.totalIncome || 0)} color="bg-orange-600" />
//           <InfoCards icon={<LuHandCoins />} label="Total Expense" value={addThousandSeprator(dashboardDate?.totalExpense || 0)} color="bg-red-600" />
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
//           <RecentTransactions transactions={dashboardDate?.RecentTransactions} onSeeMore={() => navigate("/expense")} />

//           <FinanceOverview totalBalance={dashboardDate?.totalBalance || 0} totalIncome={dashboardDate?.totalIncome || 0} totalExpense={dashboardDate?.totalExpense || 0} />

//           <ExpenseTransactions transactions={dashboardDate?.last30DaysExpense?.transactions || []} onSeeMore={() => navigate("/expense")} />
//           <Last30DaysExpenses data={dashboardDate?.last30DaysExpense?.transactions || []} />

//           <RecentIncomeWithChart data={dashboardDate?.Last60DaysIncome?.transactions?.slice(0, 4) || []} totalIncome={dashboardDate?.totalIncome || 0} />
//           <RecentIncome transactions={dashboardDate?.Last60DaysIncome?.transactions || 0} onSeeMore={() => navigate("/income")} />
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default Home;

import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apiPath";
import InfoCards from "../../components/Cards/InfoCards";
import { addThousandSeprator } from "../../utils/helper";
import { IoMdCard } from "react-icons/io";
import { LuHandCoins, LuWalletMinimal } from "react-icons/lu";
import RecentTransactions from "../../components/Dashboard/RecentTransactions";
import FinanceOverview from "../../components/Dashboard/FinanceOverview";
import ExpenseTransactions from "../../components/Dashboard/ExpenseTransactions";
import Last30DaysExpenses from "../../components/Dashboard/Last30DaysExpense";
import RecentIncomeWithChart from "../../components/Dashboard/RecentIncomeWithChart";
import RecentIncome from "../../components/Dashboard/RecentIncome";

const Home = () => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchDashboardData = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const response = await axiosInstance.get(API_PATHS.DASHBOARD.GET_DATA);

      if (response.data) {
        const data = {
          totalBalance: response.data.totalBalance || 0,
          totalIncome: response.data.totalIncome || 0,
          totalExpense: response.data.totalExpense || 0,
          recentTransactions: response.data.recentTransactions || [],
          last30DaysExpense: {
            transactions: response.data.last30DaysExpenses?.transactions || [],
          },
          last60DaysIncome: {
            transactions: (response.data.last60DaysIncome?.transactions || []).filter((txn) => new Date(txn.date) >= new Date(Date.now() - 60 * 24 * 60 * 60 * 1000)),
          },
        };

        setDashboardData(data);
      }
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="my-5 mx-auto">
        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InfoCards icon={<IoMdCard />} label="Total Balance" value={addThousandSeprator(dashboardData?.totalBalance)} color="bg-purple-600" />
          <InfoCards icon={<LuWalletMinimal />} label="Total Income" value={addThousandSeprator(dashboardData?.totalIncome)} color="bg-orange-600" />
          <InfoCards icon={<LuHandCoins />} label="Total Expense" value={addThousandSeprator(dashboardData?.totalExpense)} color="bg-red-600" />
        </div>

        {/* Dashboard Grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Recent Transactions */}
          <RecentTransactions transactions={dashboardData?.recentTransactions || []} onSeeMore={() => navigate("/expense")} />

          {/* Finance Overview Chart */}
          <FinanceOverview totalBalance={dashboardData?.totalBalance || 0} totalIncome={dashboardData?.totalIncome || 0} totalExpense={dashboardData?.totalExpense || 0} />

          {/* Expense Transactions Last 30 Days */}
          <ExpenseTransactions transactions={dashboardData?.last30DaysExpense?.transactions || []} onSeeMore={() => navigate("/expense")} />
          <Last30DaysExpenses data={dashboardData?.last30DaysExpense?.transactions || []} />

          {/* Recent Income with Chart */}
          <RecentIncomeWithChart data={dashboardData?.last60DaysIncome?.transactions?.slice(0, 5) || []} totalIncome={dashboardData?.totalIncome || 0} />

          {/* Recent Income List */}
          <RecentIncome transactions={dashboardData?.last60DaysIncome?.transactions || []} onSeeMore={() => navigate("/income")} />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Home;
