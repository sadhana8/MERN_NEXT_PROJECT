import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
    name: { 
        type: String,
        required: [   true, "Name is required" ],
        trim: true,
        maxlength: [ 100, "Name cannot exceed 100 characters" ],
        minlength: [ 2, "Name should have at least 2 characters" ],
    },
    
    cost: { 
        type: Number,
        required: [  true, "Cost is required" ],
        min: [ 0, "Cost cannot be negative" ],
     },

     currency: { 
        type: String,
        enum: [ "USD", "EUR", "GBP", "INR", "JPY", "AUD", "CAD", "CHF", "CNY", "SEK", "NZD", "NP" ],
        required: [  true, "Currency is required" ],
        default: "USD",
     },

     frequency: { 
        type: String,
        enum: [ "monthly", "yearly", "weekly", "daily" ],
        required: [  true, "Frequency is required" ],
        default: "monthly",
     },
     category: { 
        type: String,
        enum: [ "entertainment", "productivity", "education", "health", "other" ],
        required: [  true, "Category is required" ],
        default: "other",
     },
     paymentMethod: { 
        type: String,
        required: [  true, "Payment method is required" ],
        trim: true,
        maxlength: [ 50, "Payment method cannot exceed 50 characters" ],
        minlength: [ 2, "Payment method should have at least 2 characters" ],
     },
     status: { 
        type: String,
        enum: [ "active", "paused", "canceled" ],
        required: [  true, "Status is required" ],
        default: "active",
     },
        startDate: {
        type: Date,
        required: [ true, "Start date is required" ],
        default: Date.now,  
        validate: {
            validator: function(value) {
                return value > this.startDate;
                },
            message: "Renewal date must be after the start date"
    }
},
user:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [ true, "User ID is required" ],
    index: true,
},
}, { timestamps: true });


// Auto-calculate renewal date if missing or invalid
subscriptionSchema.pre('save', function(next) {
    if(!this.renewalDate){
           const renewalPeriods = {
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly: 365
        };
        this.renewalDate = new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriods[this.frequency]);
    }
    
    if(this.renewalDate < new Date()){
        this.status = 'expired';

    }
    next();
});

const Subscription = mongoose.model("Subscription", subscriptionSchema);
export default Subscription;