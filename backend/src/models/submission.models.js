// models/Submission.js

import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true,
  },
  examId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Exam',
    required: true,
  },
  questionOrder: [
    {
      questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question' },
      optionShuffle: [Number], // e.g., [2,0,1,3] means option positions were shuffled
      selectedAnswer: { type: Number, default: null }, // Index chosen by student (after shuffle)
    },
  ],
  score: {
    type: Number,
    default: 0,
  },
  submittedAt: {
    type: Date,
    default: Date.now,
  },
});

const Submission = mongoose.model('Submission', submissionSchema);

export default Submission;
