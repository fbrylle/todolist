import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;
const API_URL = "http://localhost:4000";

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
  try {
    const response = await axios.get(API_URL + "/todos");
    const data = response.data;
    res.render("index.ejs", {
      items: data,
    });
  } catch (error) {
    res.status(404).json({ error: "Error fetching data." });
  }
});

app.get("/edit/:id", async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}/todos/${req.params.id}`);
    const data = response.data;
    console.log(data);
    res.render("modify.ejs", {
      items: data,
    });
  } catch (error) {
    res.status(404).json({ error: "Error fetching data." });
  }
});

app.post("/add-todos", async (req, res) => {
  try {
    await axios.post(API_URL + "/todos", req.body);
    res.redirect("/");
  } catch (error) {
    res.status(404).json({ error: "Error adding todo." });
  }
});

app.post("/edit-todo/:id", async (req, res) => {
  await axios.put(`${API_URL}/todos/${req.params.id}`, req.body);
  res.redirect("/");
});

app.post("/delete-todo/:id", async (req, res) => {
  try {
    await axios.delete(`${API_URL}/todos/${req.params.id}`);
    res.redirect("/");
  } catch (error) {
    res.status(404).json({ error: "No data was removed." });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
