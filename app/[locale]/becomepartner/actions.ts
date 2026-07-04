"use server";
import nodemailer from "nodemailer";
import { format } from "date-fns";

export type SubmitPartnerFormState = {
  success: boolean;
  submittedAt?: number;
};

export async function submitPartnerForm(
  _prevState: SubmitPartnerFormState,
  data: FormData
): Promise<SubmitPartnerFormState> {
  const position = data.get("position") as string | null;
  const province = data.get("province") as string | null;
  const isDistributor = position === "ผู้จัดจำหน่าย" || position === "Distributor";

  let html = "";
  if (isDistributor) {
    const companyNameTh = data.get("companyNameTh");
    const companyNameEn = data.get("companyNameEn");
    const contactName = data.get("contactName");
    const address = data.get("address");
    const taxId = data.get("taxId");

    html = `
  <h2>New Partner Application Submitted (Distributor)</h2>

  <p>
    A new distributor partner application has been submitted and is awaiting KYC verification.
  </p>

  <table border="1" cellpadding="8" cellspacing="0">
    <tr>
      <td><strong>Position</strong></td>
      <td>${position}</td>
    </tr>
    <tr>
      <td><strong>Company Name (Thai)</strong></td>
      <td>${companyNameTh}</td>
    </tr>
    <tr>
      <td><strong>Company Name (English)</strong></td>
      <td>${companyNameEn}</td>
    </tr>
    <tr>
      <td><strong>Contact Person</strong></td>
      <td>${contactName}</td>
    </tr>
    <tr>
      <td><strong>Address</strong></td>
      <td>${address}</td>
    </tr>
    <tr>
      <td><strong>Province</strong></td>
      <td>${province}</td>
    </tr>
    <tr>
      <td><strong>13-digit Tax ID</strong></td>
      <td>${taxId}</td>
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
  } else {
    const name = data.get("name");
    const email = data.get("email");
    const phone = data.get("phone");

    html = `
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
  }
  const transporter = nodemailer.createTransport({
    host: "rom-medical.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.NO_REPLY_EMAIL_ADDRESS,
      pass: process.env.NO_REPLY_EMAIL_PASS,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });
  await transporter.verify();
  await transporter.sendMail({
    from: `"ROA Partnership Application" <${process.env.NO_REPLY_EMAIL_ADDRESS}>`,
    to: process.env.EMAIL_TO_RECEIVE_PARTNER_APPLICATION,
    subject: "Partner Application Received",
    html: html,
  });

  return {
    success: true,
    submittedAt: Date.now(),
  };
}
