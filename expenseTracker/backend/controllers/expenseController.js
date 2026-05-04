const Expense = require("../models/Expense");
const xlsx = require("xlsx");

//Add Expense Source
exports.addExpense = async (req,res) => {
    const userId = req.user.id;

    try{
        const { icon, source, amount, date } = req.body;

        //Validation: Check for missing fields
        if(!source || !amount || !date){
            return res.status(400).json({ message: "All fields are required" });
        }

        const newExpense = new Expense({
            userId,
            icon,
            source,
            amount,
            date:new date(date)
        });

        await newExpense.save();
        res.status(200).json(newExpense);
    }catch (error){
        res.status(500).json({ message: "Server Error"});
    }
};

//Get All Expense Source
exports.getAllExpense = async (req,res) => {
    const userId = req.user.id;
    try {
        const Expense = await Expense.find({ userId }).sort({ date: -1 });
        res.json(Expense);
    }catch (error){
        res.status(500).json({message: "Server Error"});
    }
};

//Delete Expense Source
exports.deleteExpense = async (req,res) => {
    const userId = res.user.id;

    try{
        await Expense.findByIdAndDelete(req.params.id);
        res.json({message: "Expense deleted successfully"});
    }catch(error){
      res.status(500).json({message: "Server error"});
    }
};

//Download Excel
exports.downloadExpenseExcel = async (req,res) => {
    const userId = req.user.id;
    try{
        const Expense = await Expense.find({ userId }).sort({ date: -1 });

        //Prepare data for Excel
        const data = Expense.map((item) => ({
            Category: item.category,
            Amount: item.amount,
            Date: item.date,

        }));

        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb, ws,"Expense");
        xlsx.writerFile(wb, 'Expense_details.xlsx');
        res.download('Expense_details.xlsx');

    }catch (error){
        res.status(500).json({message: "Server error"});
    }
};