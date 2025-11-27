const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");

const app = express();
app.use(cors());

app.use(express.static("public"));

const pool = new Pool({
  user: "postgres",          
  database: "mysite",      
  password: "morbius",       
  port: 5432
});

app.get("/news", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM news ORDER BY created_at DESC LIMIT 2"
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Ошибка сервера");
  }
});

app.listen(3000, () => {
  console.log("Сервер запущен на http://localhost:3000");
});
