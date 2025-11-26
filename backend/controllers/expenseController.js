// const Income = require("../models/Expense");
// const xlsx = require("xlsx");

// //    Add Income Source
// exports.addExpense = async (req, res) => {
//   const userId = req.user.id;

//   try {
//     const { icon, category, amount, date } = req.body;

//     // Validation: Check for missing fields
//     if (!category || !amount || !date) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const newExpense = new Income({
//       userId,
//       icon,
//       category,
//       amount,
//       date: new Date(date),
//     });

//     await newExpense.save();
//     res.status(200).json(newExpense);
//   } catch (error) {
//     res.status(500).json({ message: "Server Error" });
//   }
// };

// // @desc    Get All Income Sources
// exports.getAllExpense = async (req, res) => {
//   const userId = req.user.id;
//   try {
//     const expense = await Expense.find({ userId }).sort({ date: -1 });
//     res.json(expense);
//   } catch (error) {
//     res.status(500).json({ message: "Server Error" });
//   }
// };

// //     Delete an Income Source
// exports.deleteExpense = async (req, res) => {
//   try {
//     const deleted = await Expense.findByIdAndDelete(req.params.id);
//     if (!deleted) {
//       return res.status(404).json({ message: "Income not found" });
//     }
//     res.json({ message: "Income deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Server Error" });
//   }
// };

// //   Download Income Data as Excel
// exports.downloadExpenseExcel = async (req, res) => {
//   const userId = req.user.id;
//   try {
//     const expense = await Expense.find({ userId }).sort({ date: -1 });

//     const data = expense.map((item) => ({
//       category: item.category,
//       Amount: item.amount,
//       Date: item.date.toISOString().split("T")[0],
//     }));

//     const wb = xlsx.utils.book_new();
//     const ws = xlsx.utils.json_to_sheet(data);
//     xlsx.utils.book_append_sheet(wb, ws, "Income");

//     const filePath = "./income_details.xlsx";
//     xlsx.writeFile(wb, filePath);
//     res.download(filePath);
//   } catch (err) {
//     res.status(500).json({ message: "Server Error" });
//   }
// };

const Expense = require("../models/Expense");
const xlsx = require("xlsx");

// Add Expense
exports.addExpense = async (req, res) => {
  console.log("User:", req.user); // debug
  console.log("Body:", req.body);

  const userId = req.user?.id;

  try {
    const { icon, category, amount, date } = req.body;

    if (!category || !amount || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newExpense = new Expense({
      userId,
      icon,
      category,
      amount,
      date: new Date(date),
    });

    await newExpense.save();
    res.status(200).json(newExpense);
  } catch (error) {
    console.error("Add Expense Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get All Expenses
exports.getAllExpense = async (req, res) => {
  const userId = req.user?.id;
  try {
    const expenses = await Expense.find({ userId }).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    console.error("Get Expense Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Delete Expense
exports.deleteExpense = async (req, res) => {
  try {
    const deleted = await Expense.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Expense not found" });
    res.json({ message: "Expense deleted successfully" });
  } catch (error) {
    console.error("Delete Expense Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Download Expenses Excel
exports.downloadExpenseExcel = async (req, res) => {
  const userId = req.user?.id;
  try {
    const expenses = await Expense.find({ userId }).sort({ date: -1 });

    const data = expenses.map((item) => ({
      category: item.category,
      amount: item.amount,
      date: item.date.toISOString().split("T")[0],
      icon: item.icon,
    }));

    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(data);
    xlsx.utils.book_append_sheet(wb, ws, "Expenses");

    const filePath = "./expense_details.xlsx";
    xlsx.writeFile(wb, filePath);
    res.download(filePath);
  } catch (err) {
    console.error("Download Excel Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
};
