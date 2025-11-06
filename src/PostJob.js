import React, { useState } from "react";
import axios from "axios";

export default function PostJob() {
  const [form, setForm] = useState({ title: "", description: "", budget: "", company: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/jobs", form);
      alert("✅ Job posted successfully!");
      setForm({ title: "", description: "", budget: "", company: "" });
    } catch (err) {
      alert("❌ Failed to post job");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: "40px", backgroundColor: "#f4f6f8", minHeight: "100vh" }}>
      <div
        style={{
          maxWidth: "500px",
          margin: "auto",
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#007bff" }}>
          🏭 Post a New Job
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Job Title"
            value={form.title}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <textarea
            name="description"
            placeholder="Job Description"
            value={form.description}
            onChange={handleChange}
            required
            style={{ ...inputStyle, height: "100px" }}
          />
          <input
            type="number"
            name="budget"
            placeholder="Budget"
            value={form.budget}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={form.company}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              backgroundColor: loading ? "gray" : "#28a745",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "6px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            {loading ? "Posting..." : "Post Job"}
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",
};

