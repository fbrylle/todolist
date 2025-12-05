import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 4000;

const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "todos",
  password: "",
  port: 5432,
});

db.connect();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

let items = [];

app.get("/todos", async (req, res) => {
  try {
    const response = await db.query("SELECT * FROM items");
    items = response.rows;
    res.json(items);
  } catch (error) {
    console.error(error.message);
  }
});

app.get("/todos/:id", async (req, res) => {
  const id = req.params.id;

  const response = await db.query("SELECT * FROM items WHERE id = $1", [id]);
  res.json(response.rows);
});

app.post("/todos", async (req, res) => {
  try {
    const result = await db.query("INSERT INTO items (title) VALUES ($1)", [
      req.body.title,
    ]);
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error.message);
  }
});

app.put("/todos/:id", async (req, res) => {
  const id = req.params.id;
  const title = req.body.title;

  await db.query("UPDATE items SET title = $1 WHERE id = $2", [title, id]);
  res.json({ id, title });
});

app.delete("/todos/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await db.query("DELETE FROM items WHERE id = $1", [id]);
    res.sendStatus(200);
  } catch (error) {
    console.error(error.message);
  }
});

app.listen(port, () => {
  console.log(`API running on port ${port}`);
});
