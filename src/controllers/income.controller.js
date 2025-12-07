import * as incomeService from '../services/income.service.js';

export const getDailyIncome = async (req, res, next) => {
  try {
    const data = await incomeService.getDailyIncome(req.query.date);
    res.json({ message: "Pendapatan harian", data });
  } catch (err) {
    next(err);
  }
};

export const getDailyIncomeSummary = async (req, res, next) => {
  try {
    const data = await incomeService.getDailyIncomeSummary();
    res.json({ message: "Ringkasan pendapatan", data });
  } catch (err) {
    next(err);
  }
};

export const getTotalIncome = async (req, res, next) => {
  try {
    const data = await incomeService.getTotalIncome();
    res.json({ message: "Total seluruh pendapatan", data });
  } catch (err) {
    next(err);
  }
};
