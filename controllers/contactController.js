import { sendEmail } from "../utils/sendEmail.js";

export const sendContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    await sendEmail({
      subject: "New Contact Message",
      message: `
Name: ${name}
Email: ${email}
Message: ${message}
      `,
    });

    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false });
  }
};