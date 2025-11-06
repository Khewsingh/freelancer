import React, { useEffect, useState } from "react";
import axios from "axios";

export default function JobsList() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/jobs")
      .then((res) => setJobs(res.data))
      .catch((err) => console.error("Error fetching jobs:", err));
  }, []);

  return (
    <div style={{ padding: "30px", backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>
        🧾 Industrial Freelance Jobs
      </h2>

      {jobs.length === 0 ? (
        <p style={{ textAlign: "center" }}>No jobs found yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "20px",
            maxWidth: "1000px",
            margin: "auto",
          }}
        >
          {jobs.map((job) => (
            <div
              key={job._id}
              style={{
                backgroundColor: "white",
                borderRadius: "12px",
                padding: "20px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                transition: "transform 0.2s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
            >
              <h3 style={{ color: "#007bff" }}>{job.title}</h3>
              <p>{job.description}</p>
              <p>
                <strong>💰 Budget:</strong> ₹{job.budget}
              </p>
              <p>
                <strong>🏢 Company:</strong> {job.company}
              </p>
              <button
                style={{
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  padding: "8px 14px",
                  cursor: "pointer",
                }}
                onClick={() => alert("✅ Application sent successfully!")}
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
