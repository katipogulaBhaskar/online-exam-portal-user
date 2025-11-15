// models/Question.js
import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  examId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Exam',
    required: true,
  },
  questionText: {
    type: String,
    required: true,
  },
  options: {
    type: [String], // e.g., ["Option A", "Option B", ...]
    required: true,
  },
  correctAnswer: {
    type: Number, // index of correct option, e.g., 0, 1, 2, 3
    required: true,
  }
});

const Question = mongoose.model('Question', questionSchema);

export default Question;
