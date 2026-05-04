import express from "express";
import dotenv from "dotenv";
import connectDb from "./utils/db.js"

dotenv.config();
const app = express();

//middleware
app.use(express.json());

const port = process.env.PORT;

//importing routes
import userRoutes from './routes/user.js'

//using routes 
app.use("/api", userRoutes);

app.listen(port, () => {
    console.log(`server is running on http://localhost:${port}`);
    connectDb();
});