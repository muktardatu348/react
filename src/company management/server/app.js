const mysql = require("mysql2")
const express = require("express");
const app = express();

// Parse both form data and JSON bodies
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "company_user",
  password: "Company@123",
  database: "company_management"
}).promise();

async function connectDB() {
    try {
        await db.connect();
        console.log("MySQL connected successfully!");
    } catch (err) {
        console.log("Database connection failed:", err);
    }
}

connectDB();

app.listen(2000, ()=>{
    console.log("Running on port 2000")
  })