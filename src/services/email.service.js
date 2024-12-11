import nodemailer from 'nodemailer'
export const transporter = nodemailer.createTransport({
    service: 'gmail', // You can use any email service (e.g., Gmail, SendGrid, etc.)
    auth: {
        user: 'sameemamjadarsu@gmail.com', // Your email address
        pass: 'ucqm tqgo bhqm iwup',   // Your email password or App password (if using Gmail)
    },
});

// Function to send email
export const sendEmail = (toEmail, toName, fromName, message) => {
    const mailOptions = {
        from: 'sameemamjadarsu@gmail.com',   // Sender address
        to: toEmail,                    // List of recipients
        subject: `Message from ${fromName}`, // Subject line
        text: message,                  // Plain text body
        html: `<p>Hello ${toName},</p><p>${message}</p><p>Best regards,<br/>${fromName}</p>`, // HTML body
    };

    return transporter.sendMail(mailOptions);
};