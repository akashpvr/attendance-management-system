console.log("RUNNING MAIN.JS FILE");

const express = require("express");
const cors = require("cors");
const mysql = require("mysql");

const app = express();

app.use(cors());
app.use(express.json());

// DB CONNECTION
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "YOUR_PASSWORD", // put your password
    database: "college"
});

db.connect(err => {
    if (err) {
        console.log("DB Error:", err);
    } else {
        console.log("MySQL Connected");
    }
});

// TEST
app.get("/", (req, res) => {
    res.send("Server is running");
});

// CHECK
app.get("/check", (req, res) => {
    res.send("NEW SERVER WORKING");
});

// ADD
app.post("/addStudent", (req, res) => {
    const { name, dept, year } = req.body;

    db.query(
        "INSERT INTO students (name, dept, year) VALUES (?, ?, ?)",
        [name, dept, year],
        (err) => {
            if (err) return res.send({ message: "Error" });
            res.send({ message: "Added Successfully" });
        }
    );
});

// GET
app.get("/students", (req, res) => {
    db.query("SELECT * FROM students", (err, result) => {
        if (err) return res.send([]);
        res.send(result);
    });
});

// DELETE
app.delete("/deleteStudent/:id", (req, res) => {
    const id = req.params.id;

    console.log("Deleting:", id);

    db.query("DELETE FROM students WHERE id = ?", [id], (err) => {
        if (err) return res.send({ message: "Error deleting" });
        res.send({ message: "Deleted Successfully" });
    });
});

app.listen(5000, () => {
    console.log("SERVER STARTED ON 5000");
});