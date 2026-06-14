import express from 'express';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getUpcomingTasks,
  getCompletedTasks
} from '../controllers/taskController.js';
import { requireAuth } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.use(requireAuth);

router.get('/', getTasks);
router.post('/', createTask);
router.get('/upcoming', getUpcomingTasks);
router.get('/completed', getCompletedTasks);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;
