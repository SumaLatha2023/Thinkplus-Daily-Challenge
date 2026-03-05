const express = require("express");
const cors = require("cors");
const dailyChallengeRoutes = require("./routes/dailyChallenge.routes");
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.use("/api/daily-challenge", dailyChallengeRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});