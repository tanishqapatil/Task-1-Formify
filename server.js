const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
    res.render("index");
});

app.post("/submit", (req, res) => {
    const name = req.body.name;
    const email = req.body.email;

    res.render("result", { name: name, email: email });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});