// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();

// Middleware to allow cross-origin requests (from frontend to backend)
app.use(cors());
// Middleware to parse JSON bodies
app.use(express.json());

// POST route to handle form submissions
app.post('/send-email', (req, res) => {
    const { name, email, message } = req.body;

    // Create a transporter object using Gmail SMTP
    // IMPORTANT: You need to use an "App Password" for Gmail, not your regular password.
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER, // Your Gmail address from .env file
            pass: process.env.EMAIL_PASS, // Your Gmail App Password from .env file
        },
    });

    // Email options
    const mailOptions = {
        from: `"${name}" <${email}>`, // Sender's name and email
        to: 'manavbajaj1287@gmail.com', // Your receiving email address
        subject: `New Contact Form Submission from ${name}`,
        text: `You have a new submission from your website.\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`,
    };

    // Send the email
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error('Error sending email:', error);
            return res.status(500).send('Error sending email.');
        }
        console.log('Email sent: ' + info.response);
        res.status(200).send('Email sent successfully!');
    });
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Backend server is running on port ${PORT}`);
});
