import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.ethereal.email',
  port: process.env.SMTP_PORT || 587,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

export const sendEmailNotification = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: '"TaskFlow Reminders" <noreply@taskflow.local>',
      to,
      subject,
      text,
      html
    });
    console.log(`Notification sent to ${to}: ${info.messageId}`);
    return true;
  } catch (error) {
    console.error(`Failed to send email to ${to}:`, error.message);
    return false;
  }
};

export const triggerBrowserNotification = (userId, message) => {
  // In a real application, this would use Socket.io or Web Push
  // For the scope of this implementation, we will log it.
  console.log(`[Browser Push to User ${userId}]: ${message}`);
};
