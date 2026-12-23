import nodemailer from "nodemailer";

export const sendMail = async ({
  email,
  subject,
  message,
  htmlMessage,
}) => {
  try {
    console.log("SMTP SERVICE:", process.env.SMTP_SERVICE);
    console.log("SMTP MAIL:", process.env.SMTP_MAIL);
    console.log(
      "SMTP PASSWORD EXISTS:",
      Boolean(process.env.SMTP_PASSWORD)
    );

    const transporter = nodemailer.createTransport({
      service: process.env.SMTP_SERVICE,
      auth: {
        user: process.env.SMTP_MAIL,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    // Verify SMTP connection
    await transporter.verify();

    console.log("SMTP connection successful");

    const mailOptions = {
      from: process.env.SMTP_MAIL,
      to: email,
      subject: subject,
      text: message,
      html: htmlMessage,
    };

    const info = await transporter.sendMail(mailOptions);

    console.log("Email Sent:", info.messageId);

    return info;

  } catch (error) {
    console.error("========== EMAIL ERROR ==========");
    console.error("Message:", error.message);
    console.error("Code:", error.code);
    console.error("Command:", error.command);
    console.error("================================");

    throw error;
  }
};