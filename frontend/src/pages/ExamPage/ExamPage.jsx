import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import './ExamPage.css'; // Make sure your CSS matches styling

export default function ExamPage() {
  const navigate = useNavigate();
  const { examId } = useParams();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [exam, setExam] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const timerRef = useRef(null);

  const examEndTimeKey = `exam_${examId}_endTime`;

  // Load user info from localStorage
  useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    const storedEmail = localStorage.getItem("email");
    if (storedUsername && storedEmail) {
      setUsername(storedUsername);
      setEmail(storedEmail);
    }
  }, []);

  // Fetch exam and setup timer with persistence
  useEffect(() => {
    async function fetchExam() {
      try {
        const res = await axios.get(`http://localhost:5000/api/exams/${examId}`);
        const data = res.data;
        setExam(data);

        const storedEndTime = localStorage.getItem(examEndTimeKey);
        if (storedEndTime) {
          const remaining = Math.floor((new Date(storedEndTime).getTime() - Date.now()) / 1000);
          if (remaining > 0) {
            setTimeLeft(remaining);
          } else {
            setTimeLeft(0);
          }
        } else {
          const endTime = new Date(Date.now() + data.duration * 60 * 1000);
          localStorage.setItem(examEndTimeKey, endTime.toISOString());
          setTimeLeft(data.duration * 60);
        }
      } catch (err) {
        alert("Error loading exam: " + err.message);
        navigate("/exams");
      }
    }
    fetchExam();
  }, [examId, navigate]);

  // Timer countdown
  useEffect(() => {
    if (timeLeft <= 0 && exam) {
      alert("Time is up! Your exam will be submitted.");
      localStorage.removeItem(examEndTimeKey);
      handleSubmit();
      return;
    }

    timerRef.current = setTimeout(() => {
      setTimeLeft(t => t - 1);
    }, 1000);

    return () => clearTimeout(timerRef.current);
  }, [timeLeft, exam]);

  if (!exam) return <div style={{ padding: "2rem", textAlign: "center" }}>Loading exam...</div>;

  const currentQuestion = exam.questions[currentQuestionIndex];
  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === exam.questions.length - 1;

  // Format mm:ss
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  // Select option
  const selectOption = (optionIdx) => {
    setSelectedOptions(prev => ({
      ...prev,
      [currentQuestionIndex]: optionIdx,
    }));
  };

  // Clear selection
  const clearSelection = () => {
    setSelectedOptions(prev => {
      const copy = { ...prev };
      delete copy[currentQuestionIndex];
      return copy;
    });
  };

  // Navigate questions
  const goPrev = () => {
    if (!isFirstQuestion) setCurrentQuestionIndex(i => i - 1);
  };
  const goNext = () => {
    if (!isLastQuestion) setCurrentQuestionIndex(i => i + 1);
  };

  // Submit exam with axios
  const handleSubmit = async () => {
  if (!window.confirm("Are you sure you want to submit the exam?")) return;

  try {
    const questionOrder = exam.questions.map((q, idx) => ({
      questionId: q._id,
      optionShuffle: q.options.map((_, i) => i), // no shuffle
      selectedAnswer: selectedOptions[idx] !== undefined ? selectedOptions[idx] : null,
    }));

    const studentId = localStorage.getItem("userId"); // userId stored in localStorage

    if (!studentId) {
      alert("User not identified. Please login again.");
      return;
    }

    const res = await axios.post('http://localhost:5000/api/submit/submit-exam', {
      studentId,
      examId,
      questionOrder,
    }, {
      headers: {
        'Content-Type': 'application/json',
      }
    });

    alert("Exam submitted successfully! You can view your results later.");

    localStorage.removeItem(examEndTimeKey);

    navigate("/exams");
  } catch (err) {
    alert(`Error submitting exam: ${err.response?.data?.error || err.message}`);
  }
};

  return (
    <div className="exam-page">
      <header className="exam-header">
        <div className="user-info">
          <div>{username}</div>
          <div>{email}</div>
        </div>
        <div className="timer">{formatTime(timeLeft)}</div>
      </header>

      <main className="exam-content">
        <div className="question-text">
          {`Q${currentQuestionIndex + 1}. ${currentQuestion.questionText}`}
        </div>

        <div className="options-list">
          {currentQuestion.options.map((opt, idx) => (
            <button
              key={idx}
              className={`option-btn ${selectedOptions[currentQuestionIndex] === idx ? 'selected' : ''}`}
              onClick={() => selectOption(idx)}
              type="button"
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="navigation-buttons">
          <button className="nav-btn prev" disabled={isFirstQuestion} onClick={goPrev}>
            Previous
          </button>
          <button className="nav-btn clear" onClick={clearSelection}>
            Clear
          </button>
          <button className="nav-btn next" disabled={isLastQuestion} onClick={goNext}>
            Next
          </button>
          <button className="nav-btn submit" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </main>
    </div>
  );
}
