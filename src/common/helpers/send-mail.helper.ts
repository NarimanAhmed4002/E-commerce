import * as nodemailer from 'nodemailer';
export const sendMail = async (mailOptions: nodemailer.SendMailOptions) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.USER,
      pass: process.env.PASS,
    },
  });

  await transporter.sendMail(mailOptions);
};
