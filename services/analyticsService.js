const  Record  = require("../models/Record.js");

const getSummary = async () => {
  const records = await Record.find();

  let income = 0, expense = 0;
  const categories = {};

  records.forEach(r => {
    if (r.type === "income") income += r.amount;
    else expense += r.amount;

    categories[r.category] =
      (categories[r.category] || 0) + r.amount;
  });

  return {
    totalIncome: income,
    totalExpense: expense,
    netBalance: income - expense,
    categoryBreakdown: categories
  };
};

module.exports = {getSummary}