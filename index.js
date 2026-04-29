
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

app.get("/api/science-fact", (req, res) => {
  console.log("API called");

  const facts = [
    "Honey never spoils.",
    "Octopuses have three hearts.",
    "The Sun is huge."
  ];

  const randomFact = facts[Math.floor(Math.random() * facts.length)];

  res.json({ fact: randomFact });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});