import nodemailer from 'nodemailer';
import { SENDER_MAIL, EMAIL_PASSWORD } from '../../config/config.js';


const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  auth: {
    user: SENDER_MAIL,
    pass: EMAIL_PASSWORD,
  },
});

export async function sendEmail(to, subject,html) {
  return await transporter.sendMail({
    from: `Saraha App <${SENDER_MAIL}>`,
    to: to,
    subject: subject,
    html: html,
  });
}

