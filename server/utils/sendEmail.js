import nodemailer from "nodemailer";

const createTransporter = () =>
  nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

export async function sendOrderEmail({ to, subject, heading, message, order }) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS || !to) {
    console.log(`[Email skipped] ${subject} -> ${to}`);
    return;
  }

  const transporter = createTransporter();
  const orderRef = String(order._id).slice(-7).toUpperCase();
  const totalText = `LKR ${Number(order.totalPrice || 0).toLocaleString("en-LK", {
    minimumFractionDigits: 2,
  })}`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #e4e1d9; padding: 28px; background: #fbfaf7; color: #24231f;">
      <h2 style="margin: 0 0 8px; color: #303229;">Modern Living</h2>
      <p style="font-size: 11px; letter-spacing: 2px; color: #9a7651; margin: 0 0 20px;">FURNITURE &amp; OBJECTS</p>
      <h3 style="margin: 0 0 12px;">${heading}</h3>
      <p style="font-size: 14px; line-height: 1.6; color: #57564f;">${message}</p>
      <div style="background: #eeece5; padding: 14px 18px; margin: 20px 0; font-size: 13px;">
        <p style="margin: 4px 0;"><strong>Order Reference:</strong> #${orderRef}</p>
        <p style="margin: 4px 0;"><strong>Status:</strong> ${order.status}</p>
        <p style="margin: 4px 0;"><strong>Payment:</strong> ${order.paymentStatus || order.paymentMethod || "Pending"}</p>
        <p style="margin: 4px 0;"><strong>Total:</strong> ${totalText}</p>
      </div>
      <p style="font-size: 12px; color: #858178;">Thank you for choosing Modern Living.</p>
    </div>
  `;

  await transporter.sendMail({
    from: process.env.SMTP_FROM || `"Modern Living" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html,
  });
}