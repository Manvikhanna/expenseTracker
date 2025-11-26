const Income = require("../models/Income");
const Expense = require("../models/Expense");
const { Types } = require("mongoose");

exports.getDashboardData = async (req, res) => {
  try {
    const userId = req.user.id;
    const userObjectId = new Types.ObjectId(userId);

    // Total Income
    const totalIncomeAgg = await Income.aggregate([{ $match: { userId: userObjectId } }, { $group: { _id: null, total: { $sum: "$amount" } } }]);
    const totalIncome = totalIncomeAgg[0]?.total || 0;

    // Total Expense
    const totalExpenseAgg = await Expense.aggregate([{ $match: { userId: userObjectId } }, { $group: { _id: null, total: { $sum: "$amount" } } }]);
    const totalExpense = totalExpenseAgg[0]?.total || 0;

    // Last 60 days income
    const last60DaysIncomeTransactions = await Income.find({
      userId: userObjectId,
      date: { $gte: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000) },
    }).sort({ date: -1 });
    const incomeLast60Days = last60DaysIncomeTransactions.reduce((sum, txn) => sum + txn.amount, 0);

    // Last 30 days expenses
    const last30DaysExpenseTransactions = await Expense.find({
      userId: userObjectId,
      date: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
    }).sort({ date: -1 });
    const expensesLast30Days = last30DaysExpenseTransactions.reduce((sum, txn) => sum + txn.amount, 0);

    // Recent 5 transactions from income & expense combined, sorted by date
    const recentIncome = (await Income.find({ userId: userObjectId }).sort({ date: -1 }).limit(5)).map((txn) => ({
      ...txn.toObject(),
      type: "income",
    }));

    const recentExpense = (await Expense.find({ userId: userObjectId }).sort({ date: -1 }).limit(5)).map((txn) => ({
      ...txn.toObject(),
      type: "expense",
    }));

    const recentTransactions = [...recentIncome, ...recentExpense].sort((a, b) => b.date - a.date);

    // Send response
    res.json({
      totalBalance: totalIncome - totalExpense,
      totalIncome,
      totalExpense,
      last30DaysExpenses: {
        total: expensesLast30Days,
        transactions: last30DaysExpenseTransactions,
      },
      last60DaysIncome: {
        total: incomeLast60Days,
        transactions: last60DaysIncomeTransactions,
      },
      recentTransactions,
    });
  } catch (error) {
    console.error("Dashboard Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};
