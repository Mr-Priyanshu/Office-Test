//connect my sql database
const mysql = require("mysql");
const dotenv = require("dotenv");
dotenv.config();

const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "your_password",
    database: "office_test_section"
});

con.connect((err) => {
    if (err) {
        console.error("Error connecting to MySQL:", err);
        return;
    }
    console.log("Connected to MySQL database!");
});

module.exports = con;

