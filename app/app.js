const express = require("express");
const mysql = require("mysql");
const app = express();

const db = mysql.createConnection({
  host: "db",
  user: "root",
  password: "password",
  database: "mydb",
});

db.connect(err => {
  if (err) {
    console.error("Database connection failed:", err.stack);
    return;
  }
  console.log("Connected to MySQL!");
});

app.get("/", (req, res) => {
  db.query("SELECT NOW()", (err, result) => {
    if (err) return res.send("Error querying DB");
    res.send("Hello from Docker! Time from DB: " + result[0]['NOW()']);
  });
});

app.listen(3000, () => console.log("App running on http://localhost:3000"));