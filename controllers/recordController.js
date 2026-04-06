const  Record = require("../models/Record.js");

 const createRecord = async (req, res) => {
  const record = await Record.create({
    ...req.body,
    createdBy: req.user.id
  });
  res.json(record);
};

 const getRecords = async (req, res) => {
  const { type, category } = req.query;

  const filter = {};
  if (type) filter.type = type;
  if (category) filter.category = category;

  const records = await Record.find(filter);
  res.json(records);
};

const deleteRecord = async (req, res) => {
  await Record.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};


module.exports = {createRecord , getRecords , deleteRecord}