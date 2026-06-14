import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getTasks = async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      where: { userId: req.user.id },
      orderBy: { dueDate: 'asc' }
    });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUpcomingTasks = async (req, res) => {
  try {
    const today = new Date();
    const tasks = await prisma.task.findMany({
      where: {
        userId: req.user.id,
        status: 'PENDING',
        dueDate: {
          gte: today
        }
      },
      orderBy: { dueDate: 'asc' }
    });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCompletedTasks = async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      where: { userId: req.user.id, status: 'COMPLETED' },
      orderBy: { updatedAt: 'desc' }
    });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description, dueDate, dueTime, priority, status } = req.body;
    
    // Parse the date to ensure it conforms to DateTime
    const parsedDueDate = new Date(dueDate);

    const task = await prisma.task.create({
      data: {
        title,
        description,
        dueDate: parsedDueDate,
        dueTime,
        priority: priority || 'MEDIUM',
        status: status || 'PENDING',
        userId: req.user.id
      }
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, dueDate, dueTime, priority, status } = req.body;

    const task = await prisma.task.findUnique({ where: { id } });
    
    if (!task) return res.status(404).json({ error: 'Task not found' });
    if (task.userId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });

    let data = { title, description, dueTime, priority, status };
    if (dueDate) {
      data.dueDate = new Date(dueDate);
    }

    const updatedTask = await prisma.task.update({
      where: { id },
      data
    });

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await prisma.task.findUnique({ where: { id } });
    
    if (!task) return res.status(404).json({ error: 'Task not found' });
    if (task.userId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });

    await prisma.task.delete({ where: { id } });

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
