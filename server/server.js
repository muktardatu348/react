const mysql = require("mysql2")
const express = require("express");
const app = express();

// Parse both form data and JSON bodies
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const cors = require("cors");

app.use(cors());
app.use(cors({
    origin: "http://localhost:5173"
}));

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

app.get("/employees", async (req, res) => {
    try {
        const [result] = await db.query("SELECT * FROM employees");
        res.json(result);
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Failed to fetch employees" });
    }
});


app.post("/employees", async (req, res) => {
    try {
        const { name, department, email, salary } = req.body;

        const sql = `
            INSERT INTO employees (name, department, email, salary)
            VALUES (?, ?, ?, ?)
        `;

        const [result] = await db.query(sql, [
            name,
            department,
            email,
            salary
        ]);

        res.status(201).json({
            
            message: "Employee added successfully",
            employeeId: result.insertId
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Failed to add employee" });
    }
});

app.put("/employees/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, department, email, salary } = req.body;

        const sql = `
            UPDATE employees
            SET name = ?, department = ?, email = ?, salary = ?
            WHERE id = ?
        `;

        const [result] = await db.query(sql, [
            name,
            department,
            email,
            salary,
            id
        ]);

        res.json({ message: "Employee updated successfully" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Failed to update employee" });
    }
});

app.delete("/employees/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            "DELETE FROM employees WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.json({
            message: "Employee deleted successfully"
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Failed to delete employee"
        });
    }
});

app.listen(2000, ()=>{
    console.log("Running on port 2000")
  })