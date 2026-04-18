import nodemailer from "nodemailer";

// @desc Send Quote Request
export const sendQuote = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const {
      name,
      company,
      email,
      phone,
      product,
      quantity,
      message,
    } = req.body;

    // Validation
    if (!name || !email || !phone || !product) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing",
      });
    }

    // Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // File info (if uploaded)
    let fileInfo = "No file uploaded";
    if (req.file) {
      fileInfo = req.file.originalname;
    }

    // Email HTML
    const htmlContent = `
      <h2>New Quote Request</h2>

      <p><b>Name:</b> ${name}</p>
      <p><b>Company:</b> ${company || "N/A"}</p>
      <p><b>Email:</b> ${email}</p>
      <p><b>Phone:</b> ${phone}</p>
      <p><b>Product:</b> ${product}</p>
      <p><b>Quantity:</b> ${quantity || "N/A"}</p>
      <p><b>Message:</b> ${message || "N/A"}</p>
      <p><b>File:</b> ${fileInfo}</p>
    `;

    // Mail options
    const mailOptions = {
      from: email,
      to: process.env.EMAIL_USER,
      subject: "New Quote Request - BioSpectrix",
      html: htmlContent,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({
      success: true,
      message: "Quote request sent successfully",
    });

  } catch (error) {
    console.error("QUOTE ERROR:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};