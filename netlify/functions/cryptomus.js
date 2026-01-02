const axios = require("axios");
const crypto = require("crypto");

exports.handler = async (event) => {

  // 🔹 1) WEBHOOK (Cryptomus yahan hit karega)
  if (event.httpMethod === "POST" && event.path.endsWith("/webhook")) {

    const sign = crypto
      .createHash("md5")
      .update(
        Buffer.from(event.body).toString("base64") +
        process.env.CRYPTOMUS_API_KEY
      )
      .digest("hex");

    if (sign !== event.headers.sign) {
      return { statusCode: 403, body: "Invalid signature" };
    }

    const data = JSON.parse(event.body);

    if (data.status === "paid") {
      console.log("✅ PAYMENT SUCCESS:", data.order_id);
    }

    return { statusCode: 200, body: "OK" };
  }

  // 🔹 2) CREATE PAYMENT (Website yahan request bheje gi)
  if (event.httpMethod === "POST") {

    const { amount } = JSON.parse(event.body);

    const payload = {
      amount: amount,
      currency: "USD",
      order_id: "order_" + Date.now(),
      url_callback:
        "https://CHANGE-THIS.netlify.app/.netlify/functions/cryptomus/webhook",
      url_success: "https://mosedu.online/success",
      url_return: "https://mosedu.online/"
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
          sign: sign,
          "Content-Type": "application/json"
        }
      }
    );

    return {
      statusCode: 200,
      body: JSON.stringify(res.data)
    };
  }

  return { statusCode: 404, body: "Not Found" };
};
