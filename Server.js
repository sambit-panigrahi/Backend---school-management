const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./server/config/db");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./server/routes/authRoutes"));
app.use("/api/admission", require("./server/routes/admissionRoutes"));
app.use("/api/student", require("./server/routes/studentRoutes"));
app.use("/api/fees", require("./server/routes/feesRoutes")); 
app.use("/api/fees", require("./server/routes/feeHistoryRoutes")); // <- note we mounted here to match frontend
app.use("/api/result", require("./server/routes/resultRoutes"));
app.use("/api/viewresult", require("./server/routes/viewResultRoutes"));
app.use("/api/staff", require("./server/routes/staffRoutes"));

app.get("/", (req, res) => {
  res.send("Backend is running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
