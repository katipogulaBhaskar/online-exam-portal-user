import Exam from '../models/exam.models.js';
import Question from '../models/questions.models.js';

// 📄 Get all available exams (User side)
export const getAvailableExams = async (req, res) => {
  try {
    const exams = await Exam.find()
      .select('title description duration createdAt') // No admin info
      .sort({ createdAt: -1 });

    res.status(200).json(exams);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch exams', details: err.message });
  }
};

// 🔍 Get exam details with questions (no correct answers)
export const getExamForUser = async (req, res) => {
  try {
    const { id } = req.params;

    const exam = await Exam.findById(id).populate({
      path: 'questions',
      select: 'questionText options', // Do NOT send correctAnswer
    });

    if (!exam) {
      return res.status(404).json({ error: 'Exam not found' });
    }

    res.status(200).json(exam);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch exam', details: err.message });
  }
};
