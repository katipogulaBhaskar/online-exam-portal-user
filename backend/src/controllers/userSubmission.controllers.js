import Submission from '../models/submission.models.js';
import Exam from '../models/exam.models.js';
import Question from '../models/questions.models.js';

// 📝 Submit Exam
export const submitExam = async (req, res) => {
  try {
    const { studentId, examId, questionOrder } = req.body;

    if (!studentId) {
      return res.status(400).json({ error: 'Student ID is required' });
    }

    // Validate exam exists
    const exam = await Exam.findById(examId).populate('questions');
    if (!exam) {
      return res.status(404).json({ error: 'Exam not found' });
    }

    // Calculate score
    let score = 0;
    for (let item of questionOrder) {
      const question = await Question.findById(item.questionId);
      if (!question) continue;

      // Use correctAnswer as index directly
      const correctIndex = question.correctAnswer;
      const shuffledCorrectIndex = item.optionShuffle.indexOf(correctIndex);

      if (item.selectedAnswer === shuffledCorrectIndex) {
        score++;
      }
    }

    // Save submission
    const submission = new Submission({
      studentId,
      examId,
      questionOrder,
      score,
    });

    await submission.save();

    res.status(201).json({
      message: 'Exam submitted successfully',
      submissionId: submission._id,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit exam', details: err.message });
  }
};
