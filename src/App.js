import React, { useState, useEffect } from "react";
import { FaIndustry, FaUserTie, FaSignOutAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import Login from "./Login";
import Signup from "./Signup";
import JobsList from "./JobsList";
import PostJob from "./PostJob";

function App() {
  const [role, setRole] = useState(localStorage.getItem("role"));
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    if (!role) localStorage.clear();
  }, [role]);

  // 🔒 If not logged in → show Login or Signup
  if (!role) {
    return showSignup ? (
      <Signup onSwitch={() => setShowSignup(false)} />
    ) : (
      <Login onSwitch={() => setShowSignup(true)} onLogin={setRole} />
    );
  }

  // 🧠 Logged-in user → show their dashboard
  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        backgroundColor: "#f5f6fa",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* 🔝 Navbar */}
      <nav
        style={{
          background: "linear-gradient(90deg, #0052D4, #4364F7, #6FB1FC)",
          color: "white",
          padding: "15px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <FaIndustry size={28} />
          <h2 style={{ margin: 0 }}>Industrial Freelance Hub</h2>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <span style={{ fontSize: "16px" }}>
            👋 Hello, <b>{localStorage.getItem("name")}</b>
          </span>

          <button
            onClick={() => {
              localStorage.clear();
              setRole(null);
            }}
            style={{
              background: "#ff6b6b",
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "8px 12px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </nav>

      {/* 🌈 Dashboard Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ flex: 1, paddingTop: "20px" }}
      >
        {role === "company" ? (
          <div>
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
              <h3
                style={{
                  color: "#007bff",
                  marginBottom: "10px",
                  fontWeight: "600",
                }}
              >
                🏢 Company Dashboard
              </h3>
              <p style={{ color: "#555" }}>
                Post and manage your industrial service jobs here.
              </p>
            </div>
            <PostJob />
          </div>
        ) : (
          <div>
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
              <h3
                style={{
                  color: "#28a745",
                  marginBottom: "10px",
                  fontWeight: "600",
                }}
              >
                👷 Freelancer Dashboard
              </h3>
              <p style={{ color: "#555" }}>
                Browse available industrial service gigs and apply instantly.
              </p>
            </div>
            <JobsList />
          </div>
        )}
      </motion.div>

      {/* 🧭 Footer */}
      <footer
        style={{
          textAlign: "center",
          background: "#222",
          color: "#ddd",
          padding: "15px",
          fontSize: "14px",
          marginTop: "auto",
        }}
      >
        © 2025 Industrial Freelance Board | Built by <b>Surya Rajpurohit</b> 🚀
      </footer>
    </div>
  );
}

export default App;
