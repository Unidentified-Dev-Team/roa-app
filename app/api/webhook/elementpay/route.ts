import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

interface DataBody {
  merchantOrder: string;
}

interface ResponseBody {
  status: number;
  message: string;
  timestamp: string;
}

const apiBaseUrl = process.env.API_BASE_URL ?? "";
const secret = process.env.SECRET_KEY ?? "";
const merchantKey = process.env.NEXT_PUBLIC_MERCHANT_KEY ?? "";
const webhookSecret = process.env.WEBHOOK_SECRET ?? "";

const timestamp = Math.floor(new Date().getTime() / 1000);

export async function POST(req: NextRequest) {
  console.log("=========Incoming Reqeust=========");
  const formData = await req.formData();
  const hash = formData.get("hash");
  const amount = Number(formData.get("amount")) ?? 0;
  const id = formData.get("id")?.toString() ?? "";
  const orderId = formData.get("order")?.toString() ?? "";
  // const data = formData.get("data");
  // const parsedData: DataBody | null =
  //   typeof data === "string" ? JSON.parse(data) : null;

  // TODO: delete this
  // for (const [key, value] of formData.entries()) {
  //   console.log(key, value);
  // }

  // check incoming request
  const method = formData.get("method");
  const verifiedPaymentId = await verifyMerchantOrderID(id, orderId);

  switch (method) {
    // check method
    case "check":
      if (hash === "badhash") {
        const resBody = createResponse(401, "Wrong hash", timestamp.toString());
        const hashed = hashResponse(resBody);
        return NextResponse.json({
          response: resBody,
          hash: hashed,
        });
      }

      if (amount <= 0) {
        const resBody = createResponse(
          475,
          "Wrong amount",
          timestamp.toString(),
        );
        const hashed = hashResponse(resBody);
        return NextResponse.json({
          response: resBody,
          hash: hashed,
        });
      }

      if (!verifiedPaymentId) {
        const resBody = createResponse(
          475,
          "Wrong order id",
          timestamp.toString(),
        );
        const hashed = hashResponse(resBody);
        return NextResponse.json({
          response: resBody,
          hash: hashed,
        });
      } else {
        const resBody = createResponse(
          270,
          "Account exist",
          timestamp.toString(),
        );
        const hashed = hashResponse(resBody);
        return NextResponse.json({
          response: resBody,
          hash: hashed,
        });
      }

    // pay method
    case "pay":
      if (hash === "badhash") {
        const resBody = createResponse(401, "Wrong hash", timestamp.toString());
        const hashed = hashResponse(resBody);
        return NextResponse.json({
          response: resBody,
          hash: hashed,
        });
      }

      if (amount <= 0) {
        const resBody = createResponse(
          475,
          "Wrong amount",
          timestamp.toString(),
        );
        const hashed = hashResponse(resBody);
        return NextResponse.json({
          response: resBody,
          hash: hashed,
        });
      }

      if (!verifiedPaymentId) {
        const resBody = createResponse(
          475,
          "Wrong order id",
          timestamp.toString(),
        );
        const hashed = hashResponse(resBody);
        return NextResponse.json({
          response: resBody,
          hash: hashed,
        });
      } else {
        const resBody = createResponse(
          205,
          "Payment success",
          timestamp.toString(),
        );
        const hashed = hashResponse(resBody);
        return NextResponse.json({
          response: resBody,
          hash: hashed,
        });
      }
  }
}

function createResponse(status: number, message: string, timestamp: string) {
  return {
    status: status,
    message: message,
    timestamp: timestamp,
  };
}

function hashResponse(resBody: ResponseBody) {
  return crypto
    .createHmac("sha1", webhookSecret)
    .update(JSON.stringify(resBody))
    .digest("hex");
}

async function verifyMerchantOrderID(
  paymentId: string,
  orderId: string,
): Promise<boolean> {
  const apiUrl = `${apiBaseUrl}/merchant/getStatus`;

  const timestamp = Math.floor(Date.now() / 1000);

  const forHmac = `getStatus?payment_id=${paymentId}&key=${merchantKey}&timestamp=${timestamp}`;

  const hmac = crypto.createHmac("sha1", secret).update(forHmac).digest("hex");

  const params = new URLSearchParams({
    payment_id: paymentId,
    key: merchantKey,
    timestamp: timestamp.toString(),
    hash: hmac,
  });

  const res = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  const data = await res.json();

  if (data.error?.code === 474) return false;
  if (data.response?.id != paymentId) return false;
  if (data.response?.order != orderId) return false;

  return true;
}
