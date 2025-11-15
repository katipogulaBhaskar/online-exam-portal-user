import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Dashboard/Dashboard.css";

export default function Exams() {
  const userId = localStorage.getItem("userId");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [exams, setExams] = useState([]);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");  // use navigate instead of window.location.href for SPA behavior
  };

  const handleChangePassword = () => {
    navigate("/change-password");
  };

  useEffect(() => {
    if (userId) {
      fetch(`http://localhost:5000/api/user/${userId}`)  // Update this URL too if needed
        .then(async (res) => {
          if (!res.ok) throw new Error("Failed to fetch user info");
          return res.json();
        })
        .then((data) => {
          setUsername(data.username);
          setEmail(data.email);
        })
        .catch((err) => console.error("Error fetching user details:", err));
    }
  }, [userId]);

  useEffect(() => {
    fetch("http://localhost:5000/api/exams")  // <-- Updated here
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to fetch exams");
        return res.json();
      })
      .then((data) => {
        setExams(data);
      })
      .catch((err) => console.error("Error fetching exams:", err));
  }, []);

  const startExam = (examId) => {
    navigate(`/exam/${examId}`);
  };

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

      {/* Exams List */}
      <div
        className="dashboard-container"
        style={{ flexDirection: "column", gap: "20px", marginTop: "30px" }}
      >
        {exams.length === 0 ? (
          <p style={{ textAlign: "center" }}>No exams available.</p>
        ) : (
          exams.map((exam) => (
            <div
              key={exam._id}
              className="dashboard-card"
              style={{ borderRadius: "15px", border: "3px solid black" }}
            >
              <h3>{exam.title}</h3>
              <p>
                <strong>Description:</strong> {exam.description || "No description"}
              </p>
              <p>
                <strong>Duration:</strong> {exam.duration} minutes
              </p>
              <button
                className="take-test"
                style={{ marginTop: "15px", padding: "0.5rem 1.2rem", borderRadius: "20px" }}
                onClick={() => startExam(exam._id)}
              >
                Start Exam
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
