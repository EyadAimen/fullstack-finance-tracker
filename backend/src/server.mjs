import express from "express";
import dotenv from "dotenv";
import mysql2 from "mysql2";
import cors from "cors";
import cookieParser from "cookie-parser";
import transactionRoute from "./routes/transactionRoutes.mjs";
import futureTransactionRoute from "./routes/futureTransactionRoutes.mjs";
import userRoute from "./routes/userRoutes.mjs";
import aiRoute from "./routes/aiRoutes.mjs";
import authRoute from "./routes/authRoutes.mjs";
import mysqlQuery from "./utils/query.mjs";
dotenv.config();



const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}))
app.use(express.json());
app.use(cookieParser("secret"))
// End Points to process
// User route 
app.use("/api/user", userRoute);
// Made transaction route
app.use("/api/transactions", transactionRoute);
// To do transaction route
app.use("/api/FutureTransactions", futureTransactionRoute);

// AI Route
app.use("/api/ai", aiRoute);

// to handle the refresh token
app.use("/api/auth", authRoute);




// connecting to the database here because the dotenv didnt work in a seperate file and mysql2 tries to create the connection before getting the dotenv variables


const mysql = mysql2.createConnection({
    host: process.env.HOST,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DATABASE,
    timezone: "Z"
});


app.listen(PORT, ()=> {
    console.log(`Listening on port ${PORT}...`);
});

export default mysql;