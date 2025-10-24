// create Controller file API and Route Setup Function POST GET PUT DELETE with API

const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/employees", (req, res) => {
    const { name, department, salary } = req.body;
    const sql = "INSERT INTO employees (name, department, salary) VALUES (?, ?, ?)";
    const values = [name, department, salary];
    db.query(sql, values, (err, result) => {
        try {
        if (err) {
            console.log(err);
            res.status(500).send("Error insert data");
        } else {
            res.status(200).send("Data insert successfully");
        }
    } catch (error) {
        console.log(error);
        res.status(500).send("Error insert data");
    }
    });
});

router.get("/employees", (req, res) => {
    const sql = "SELECT * FROM employees";
    db.query(sql, (err, result) => {
        try {
        if (err) {
            console.log(err);
            res.status(500).send("Error fetch data");
        } else {
            res.status(200).send(result);
        }
    } catch (error) {
        console.log(error);
        res.status(500).send("Error fetch data");
    }
    });
});

router.put("/employees:id", (req, res) => {
    const { name, department, salary } = req.body;
    const sql = "UPDATE employees SET name = ?, department = ?, salary = ? WHERE id = ?";
    const values = [name, department, salary, req.params.id];
    db.query(sql, values, (err, result) => {
        try {
        if (err) {
            console.log(err);
            res.status(500).send("Error updating data");
        } else {
            res.status(200).send("Data updated successfully");
        }
    } catch (error) {
        console.log(error);
        res.status(500).send("Error updating data");
    }
    });
});

router.delete("/employees:id", (req, res) => {
    const sql = "DELETE FROM employees WHERE id = ?";
    const values = [req.params.id];
    db.query(sql, values, (err, result) => {
        try {
        if (err) {
            console.log(err);
            res.status(500).send("Error deleting data");
        } else {
            res.status(200).send("Data deleted successfully");
        }
    } catch (error) {
        console.log(error);
        res.status(500).send("Error deleting data");
    }
    });
});

module.exports = router;
