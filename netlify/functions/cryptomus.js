const axios = require("axios");
const crypto = require("crypto");

exports.handler = async (event) => {

  // ===============================
  // 1️⃣ CREATE PAYMENT (POST)
  // ===============================
  if (event.httpMethod === "POST") {

    const { amount } = JSON.parse(event.body);

    const order_id = "ORDER_" + Date.now();

    const payload = {
      amount: amount.toString(),
      currency: "USD",
      order_id,
      url_return: "https://mosedu.online/",
      url_success: "https://mosedu.online/",
      url_callback:
        "https://mosedu-backend.netlify.app/.netlify/functions/cryptomus/webhook"
    };

    const json = JSON.stringify(payload);

    const sign = crypto
      .createHash("md5")
      .update(
        Buffer.from(json).toString("base64") +
        process.env.CRYPTOMUS_API_KEY
      )
      .digest("hex");

    const res = await axios.post(
      "https://api.cryptomus.com/v1/payment",
      payload,
      {
        headers: {
          merchant: process.env.CRYPTOMUS_MERCHANT_ID,
          sign,
          "Content-Type": "application/json"
        }
      }
    );

    return {
      statusCode: 200,
      body: JSON.stringify({
        payment_url: res.data.result.url,
        order_id
      })
    };
  }

  // ===============================
  // 2️⃣ PAYMENT STATUS CHECK (GET)
  // ===============================
  if (event.httpMethod === "GET") {

    const order_id = event.queryStringParameters.order_id;

    const payload = { order_id };
    const json = JSON.stringify(payload);

    const sign = crypto
      .createHash("md5")
      .update(
        Buffer.from(json).toString("base64") +
        process.env.CRYPTOMUS_API_KEY
      )
      .digest("hex");

    const res = await axios.post(
      "https://api.cryptomus.com/v1/payment/info",
      payload,
      {
        headers: {
          merchant: process.env.CRYPTOMUS_MERCHANT_ID,
          sign,
          "Content-Type": "application/json"
        }
      }
    );

    return {
      statusCode: 200,
      body: JSON.stringify({
        status: res.data.result.status
      })
    };
  }

  // ===============================
  // 3️⃣ WEBHOOK (OPTIONAL LOGGING)
  // ===============================
  if (
    event.httpMethod === "POST" &&
    event.path.endsWith("/webhook")
  ) {
    console.log("Webhook received:", event.body);
    return { statusCode: 200, body: "OK" };
  }

  return { statusCode: 404, body: "Not Found" };
};
