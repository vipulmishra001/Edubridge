import express from 'express';
import { body, validationResult } from 'express-validator';
import {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  getDashboardStats,
} from '../controllers/studentController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

const studentValidation = [
  body('fullName').trim().notEmpty().withMessage('Full name is required'),
  body('age').isInt({ min: 3, max: 25 }).withMessage('Age must be between 3 and 25'),
  body('gender').isIn(['Male', 'Female', 'Other']).withMessage('Invalid gender'),
  body('class').trim().notEmpty().withMessage('Class is required'),
  body('schoolName').trim().notEmpty().withMessage('School name is required'),
  body('parentName').trim().notEmpty().withMessage('Parent name is required'),
  body('parentContact').trim().notEmpty().withMessage('Parent contact is required'),
  body('address').trim().notEmpty().withMessage('Address is required'),
];

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors.array().map((e) => e.msg).join(', '),
    });
  }
  next();
};

router.use(protect, adminOnly);

router.get('/stats', getDashboardStats);
router.get('/', getStudents);
router.get('/:id', getStudentById);
router.post('/', studentValidation, handleValidation, createStudent);
router.put('/:id', studentValidation, handleValidation, updateStudent);
router.delete('/:id', deleteStudent);

export default router;
