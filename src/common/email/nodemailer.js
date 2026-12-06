import nodemailer from 'nodemailer';
import { SENDER_MAIL } from '../../config/config.js';

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  auth: {
    user: 'SENDER_MAIL',
    pass: 'nvcu gzuf zejd ldbd',
  },
});

export async function sendEmail(to, subject,html) {
  transporter.sendMail({
    from: '"saraha-app"SENDER_MAIL>',
    to: to,
    subject: subject,
    html: html,
  });
}
