const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

// 🟢 MongoDB Connection
mongoose
  .connect("mongodb+srv://Khew07:Kj%237surya@freelance-job.j2eewsa.mongodb.net/industrial_jobs?appName=Freelance-Job")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// 🧱 Schemas

// 👤 User Schema (for company & freelancer)
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["user", "company"], default: "user" },
});

const User = mongoose.model("User", userSchema);

// 💼 Job Schema
const jobSchema = new mongoose.Schema({
  title: String,
  description: String,
  budget: Number,
  company: String,
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

const Job = mongoose.model("Job", jobSchema);

// 🧩 Routes

// ✅ Test Route
app.get("/", (req, res) => {
  res.send("✅ Backend + MongoDB connected successfully!");
});


// ==================== AUTH ROUTES ====================

// 📝 Signup
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword, role });
    await user.save();
    res.json({ message: "Signup successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Signup failed" });
  }
});

// 🔑 Login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      "secretkey",
      { expiresIn: "1h" }
    );

    res.json({ token, role: user.role, name: user.name });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Login failed" });
  }
});

// ==================== JOB ROUTES ====================

// ➕ Add Job (Company only)
app.post("/api/jobs", async (req, res) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.json({ message: "Job added successfully", job });
  } catch (err) {
    console.error("❌ Error adding job:", err);
    res.status(500).json({ error: "Failed to add job" });
  }
});

// 📄 Get All Jobs (Visible to all users)
app.get("/api/jobs", async (req, res) => {
  try {
    const jobs = await Job.find();
    res.json(jobs);
  } catch (err) {
    console.error("❌ Error fetching jobs:", err);
    res.status(500).json({ error: "Failed to fetch jobs" });
  }
});

// 🗑 Delete Job (Optional - for company dashboard)
app.delete("/api/jobs/:id", async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: "Job deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting job:", err);
    res.status(500).json({ error: "Failed to delete job" });
  }
});

// 🚀 Start Server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

