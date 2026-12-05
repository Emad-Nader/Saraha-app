import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  auth:{
    user: 'bobondaer550@gmail.com',
    pass: 'nvcu gzuf zejd ldbd'
  }
});

export async function sendEmail(to, subject,html) {
  transporter.sendMail({
  from:'"saraha-app" <bobondaer550@gmail.com>',
  to:to,
  subject:subject,
  html:html
});
}
