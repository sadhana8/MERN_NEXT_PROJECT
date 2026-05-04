const mongoose = require("mongoose");

const ExpenseSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, reF: "User", requires: true},
    icon: { type:String },
    category: { type: String, required: true },  //Example: food, Rent,Groceries
    amount:{ type: Date, default: Date.now},

}, { timestamps: true });

module.exports = mongoose.model("Expense", ExpenseSchema);