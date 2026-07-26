const express = require("express");
const auth = require("../middleware/auth");

const router = express.Router();

// POST /api/chat — Send message to AI, get response
router.post("/", auth, async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // If no API key, return a helpful fallback
    if (!apiKey) {
      return res.json({
        success: true,
        data: {
          role: "assistant",
          content: "AI Mentor is not configured yet. Add your GEMINI_API_KEY to the backend .env file to enable AI responses.\n\nGet a free key at: https://aistudio.google.com/app/apikey",
        },
      });
    }

    // Call Gemini API
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are an AI Learning Mentor for a campus placement preparation platform called CS Campus. You help students with:
- DSA problem explanations
- Personalized learning roadmaps
- Project ideas & guidance
- Interview preparation tips
- Code review and debugging

Be friendly, encouraging, and concise. Use markdown formatting and emojis where appropriate.

Student's question: ${message}`,
            }],
          }],
        }),
      }
    );

    const data = await response.json();
    const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't process that. Please try again.";

    res.json({
      success: true,
      data: { role: "assistant", content: aiText },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
