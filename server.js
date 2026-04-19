const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "1234", // change if needed
    database: "student_app"
});

db.connect(err => {
    if(err){
        console.log("DB ERROR:", err);
    } else {
        console.log("DB CONNECTED");
    }
});

// GET
app.get("/students", (req, res) => {
    db.query("SELECT * FROM students", (err, result) => {
        res.send(result);
    });
});

// ADD
app.post("/addStudent", (req, res) => {

    const { name, dept, year } = req.body;

    db.query(
        "INSERT INTO students (name, dept, year) VALUES (?, ?, ?)",
        [name, dept, year],
        () => res.send("Added")
    );
});

// 🔥 DELETE (IMPORTANT)
app.delete("/deleteStudent/:id", (req, res) => {

    const id = req.params.id;

    console.log("Deleting ID:", id);

    db.query(
        "DELETE FROM students WHERE id = ?",
        [id],
        (err) => {
            if(err){
                console.log(err);
                return res.send("Error");
            }
            res.send("Deleted");
        }
    );
});

// UPDATE
app.put("/updateStudent/:id", (req, res) => {

    const { name, dept, year } = req.body;

    db.query(
        "UPDATE students SET name=?, dept=?, year=? WHERE id=?",
        [name, dept, year, req.params.id],
        () => res.send("Updated")
    );
});

app.listen(5000, () => {
    console.log("SERVER RUNNING ON 5000");
});