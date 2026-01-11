import express from 'express';
import {
  createJob,
  getJobs,
  getJobById,
  runJob,
  deleteJob,
  getJobStats
} from '../controllers/jobController';
import {
  createJobValidation,
  jobIdValidation,
  jobListValidation
} from '../middleware/validation';

const router = express.Router();

// Job statistics
router.get('/stats', getJobStats);

// Job CRUD operations
router.post('/', createJobValidation, createJob);
router.get('/', jobListValidation, getJobs);
router.get('/:id', jobIdValidation, getJobById);
router.delete('/:id', jobIdValidation, deleteJob);

// Job execution
router.post('/run/:id', jobIdValidation, runJob);

export default router;