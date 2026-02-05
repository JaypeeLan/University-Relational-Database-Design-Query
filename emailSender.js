const nodemailer = require('nodemailer');


const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER || 'jplaniran01@gmail.com',
        pass: process.env.EMAIL_PASS || 'your_app_password'
    }
});

const mailOptions = {
    from: 'jplaniran01@gmail.com',
    to: 'laniranjohnpault@gmail.com',
    subject: 'Test Email from Node.js',
    text: 'Hello! This is a test email sent from Node.js using nodemailer.'
};

transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        return console.log('Error:', error);
    }
    console.log('Email sent:', info.response);
});
