    const nodemailer = require('nodemailer');

    const transporter = nodemailer.createTransport({
    service: 'gmail', // ou outro provedor SMTP
    auth: {
        user: 'seu-email@gmail.com',
        pass: 'sua-senha-ou-token-de-aplicativo'
    }
    });

    const mailOptions = {
    from: 'seu-email@gmail.com',
    to: 'destinatario@exemplo.com',
    subject: 'Assunto do Email',
    text: 'Corpo do email'
    };

    transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        console.error(error);
    } else {
        console.log('Email enviado: ' + info.response);
    }
    });