const express = require("express");
const cors = require("cors");

const app = express();

// ✅ CORS (fix your error)
app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

// ✅ Routes
const authRoutes = require("./routes/auth");
app.use("/api", authRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
  console.log("backend working fine🎉👌")
});