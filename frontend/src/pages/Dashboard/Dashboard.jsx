import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";  // import useNavigate
import "./Dashboard.css";

export default function Dashboard() {
  const userId = localStorage.getItem("userId");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();  // initialize navigate

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const handleChangePassword = () => {
    window.location.href = "/change-password";
  };

  // Navigate to Exams page on Take Test button click
  const handleTakeTest = () => {
    navigate("/exams");
  };

  useEffect(() => {
    if (userId) {
      fetch(`http://localhost:5000/api/user/${userId}`)
        .then((res) => res.json())
        .then((data) => {
          setUsername(data.username);
          setEmail(data.email);
        })
        .catch((err) => console.error("Error fetching user details:", err));
    }
  }, [userId]);

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-left">
          <p className="username">{username || "Loading..."}</p>
          <p className="email">{email || "Loading..."}</p>
        </div>
        <div className="nav-right">
          <button onClick={handleChangePassword} className="change-btn">
            Change Password
          </button>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="dashboard-container">
        <div className="dashboard-card">
          <h2>Welcome to Online Exam Portal</h2>
          <p>
            Username: <span className="highlight">{username || "Loading..."}</span>
          </p>
          <p>
            Email: <span className="highlight">{email || "Loading..."}</span>
          </p>

          <div className="dashboard-buttons">
            <button className="take-test" onClick={handleTakeTest}>
              Take Test
            </button>
            <button className="results">Results</button>
          </div>
        </div>
      </div>
    </div>
  );
}
