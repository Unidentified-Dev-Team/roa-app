"use server";
import nodemailer from "nodemailer";
import { format } from "date-fns";

export async function submitPartnerForm(data: FormData) {
  const name = data.get("name");
  const email = data.get("email");
  const phone = data.get("phone");
  const position = data.get("position");
  const province = data.get("province");
  const html: string = `
  <h2>New Partner Application Submitted</h2>

  <p>
    A new partner application has been submitted and is awaiting KYC verification.
  </p>

  <table border="1" cellpadding="8" cellspacing="0">
    <tr>
      <td><strong>Contact Person</strong></td>
      <td>${name}</td>
    </tr>
    <tr>
      <td><strong>Position</strong></td>
      <td>${position}</td>
    </tr>
    <tr>
      <td><strong>Province</strong></td>
      <td>${province}</td>
    </tr>
    <tr>
      <td><strong>Email</strong></td>
      <td>${email}</td>
    </tr>
    <tr>
      <td><strong>Phone Number</strong></td>
      <td>${phone}</td>
    </tr>
    <tr>
      <td><strong>Submitted At</strong></td>
      <td>${format(new Date(), "dd/MM/yyyy HH:mm:ss")}</td>
    </tr>
  </table>

  <p>
    Please review the application and complete the KYC verification process.
  </p>
`;
  const transporter = nodemailer.createTransport({
    host: "thsv71.hostatom.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.NO_REPLY_EMAIL_ADDRESS,
      pass: process.env.NO_REPLY_EMAIL_PASS,
    },
  });
  await transporter.verify();
  await transporter.sendMail({
    from: '"ROA" <noreply@roa.co.th>',
    to: "icettt123497@gmail.com",
    subject: "Partner Application Received",
    html: html,
  });
}
