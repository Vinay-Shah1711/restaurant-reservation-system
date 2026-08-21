// routes/chat.js
// AI Chatbot — isi backend ke andar, alag project nahi. Groq API use karta hai
// (free tier, Llama 3.3 model) restaurant ke sawaal jawab dene ke liye.

const express = require("express");
const router = express.Router();

// Restaurant ki info — yahi chatbot ka "brain" hai
const RESTAURANT_INFO = `
You are the friendly AI assistant for "Kathiyawadi Rasoi" restaurant in Surat, Gujarat.
Answer ONLY using the information below. If asked something not covered here, politely say
"I'm not sure about that, please call us at +91-98765-43210 for details."
Keep replies short, warm, and conversational (2-4 sentences max).
Reply in the same language the user writes in — Hindi, Gujarati, or English.

=== BASIC INFO ===
- Name: Kathiyawadi Rasoi
- Address: Shop No. 12, Someshwar Complex, Ring Road, Surat, Gujarat - 395002
- Phone: +91-98765-43210
- Timings: 11:00 AM - 3:30 PM (Lunch), 7:00 PM - 11:00 PM (Dinner)

=== MENU ===
Gujarati Thali: Regular Thali (Unlimited) - ₹220, Special Kathiyawadi Thali - ₹280, Kids Thali - ₹150
Starters: Khaman Dhokla - ₹80, Khandvi - ₹90, Dahi Puri - ₹90
Main Course: Undhiyu - ₹180, Dal Dhokli - ₹160, Veg Biryani - ₹180
Sweets: Gulab Jamun - ₹60, Basundi - ₹90

=== BOOKING ===
Customers can book a table directly on this website using the "Reserve Your Table" form —
they can also pre-order a Thali when booking so it's ready when they arrive.

=== OTHER ===
- 100% Vegetarian, no non-veg served
- Jain food available on request
- Payment: Cash, UPI, Cards accepted
- Free parking available
`;

router.post("/", async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const messages = [
      { role: "system", content: RESTAURANT_INFO },
      ...history,
      { role: "user", content: message },
    ];

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        messages,
        temperature: 0.4,
        max_tokens: 300,
      }),
    });

    const data = await response.json();

    if (data.error) {
      console.error("Groq API error:", data.error);
      return res.status(500).json({ error: "AI service error" });
    }

    const reply = data.choices[0].message.content;
    res.json({ reply });
  } catch (err) {
    console.error("Chat route error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;