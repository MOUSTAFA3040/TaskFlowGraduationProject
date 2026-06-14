import cron from 'node-cron';
import { PrismaClient } from '@prisma/client';
import { sendEmailNotification, triggerBrowserNotification } from './notification.js';

const prisma = new PrismaClient();

export const startScheduler = () => {
  console.log('Scheduler started: Checking for upcoming tasks every minute.');

  // Run every minute
  cron.schedule('* * * * *', async () => {
    try {
      const now = new Date();
      // Look ahead 60 minutes
      const threshold = new Date(now.getTime() + 60 * 60 * 1000); 

      // Find tasks that are pending and due within the next hour,
      // and haven't been notified yet.
      // E.g., status is PENDING, dueDate is near, and we have not created a notification log.
      
      const tasksToNotify = await prisma.task.findMany({
        where: {
          status: 'PENDING',
          dueDate: {
            gt: now,
            lte: threshold
          },
          notifications: {
            none: {
              status: 'SENT'
            }
          }
        },
        include: {
          user: true
        }
      });

      for (const task of tasksToNotify) {
        // Send Email
        const sent = await sendEmailNotification(
          task.user.email,
          `Reminder: Task "${task.title}" is due soon!`,
          `Your task "${task.title}" is due at ${task.dueTime || task.dueDate.toISOString()}. Don't forget to complete it!`,
          `<p>Your task <strong>${task.title}</strong> is due at ${task.dueTime || task.dueDate.toISOString()}</p>`
        );

        // Browser push abstraction
        triggerBrowserNotification(task.user.id, `Task "${task.title}" is due soon!`);

        // Record notification
        await prisma.notification.create({
          data: {
            taskId: task.id,
            type: 'EMAIL',
            status: sent ? 'SENT' : 'FAILED',
            dispatchAt: new Date()
          }
        });
      }

    } catch (error) {
      console.error('Error running scheduled job:', error);
    }
  });
};
