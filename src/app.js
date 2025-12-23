const express = require("express");
const app = express();
app.use(express.json());

//routes
app.use("/auth", require("./routes/authRoutes"));
app.use("/availability", require("./routes/availabilityRoutes"));
app.use("/appointments", require("./routes/appointmentRoutes"));

//health checking
app.get("/health", (req, res) => {
  res.status(200).json({ message: "API is running" });
});

module.exports = app;