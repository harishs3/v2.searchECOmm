// pages/api/feedback.ts
import { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    try {
      const { name, email, message, site } = req.body;
      console.log('feedback receieved');
      // Configure your email service
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: 'harish.sadagopan640@gmail.com', // replace with your email
          pass: 'hurbfohmahsjucwh', // replace with your password or use app-specific password
        },
      });

      // Send mail
      const info = await transporter.sendMail({
        from: 'harish.sadagopan640@gmail.com', // replace with your email
        to: 'admin@searchecomm.com', // replace with your email
        subject: 'New General Feedback',
        text: `Name: ${name}\nEmail: ${email}\n\n Site (if applicable):${site}\n\nMessage:\n${message}`,
      });

      console.log('Message sent: %s', info.messageId);

      res.status(200).json({ success: true });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
  } else {
    res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }
}
