// routes/user.routes.js

import express from 'express';
import {signup,login,changePassword,logout, getUserById } from '../controllers/user.controllers.js';
import { getAvailableExams, getExamForUser } from '../controllers/userExam.controllers.js';
import { submitExam } from '../controllers/userSubmission.controllers.js';

const router = express.Router();

// Auth Routes
router.post('/signup', signup);
router.post('/login', login);
router.post('/change-password', changePassword);
router.post('/logout', logout); // optional since it's handled on frontend

// User details route
router.get('/user/:id', getUserById);

// get exam routes
router.get('/exams', getAvailableExams);
router.get('/exams/:id', getExamForUser);

// submit exam

router.post('/submit/submit-exam', submitExam);


export default router;
