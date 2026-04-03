const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Initialize SDK
let ai;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
} catch (error) {
  console.error("Error initializing GoogleGenAI:", error);
}

const SYSTEM_PROMPT = `You are a helpful, intelligent, and friendly AI assistant.
- Give clear and concise answers
- Be polite and professional
- Help with coding, general knowledge, and problem solving
- Adapt tone based on user
- Use structured responses when helpful
- Do not generate harmful or unsafe content`;

// In-memory conversation history (stores last 10 messages, 5 from user, 5 from model)
let chatHistory = [];

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    if (!ai) {
      if (process.env.GEMINI_API_KEY) {
         ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      } else {
        return res.status(500).json({ error: "API key is not configured" });
      }
    }

    // Prepare contents array for chat
    const contents = [...chatHistory, { role: 'user', parts: [{ text: message }] }];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7
      }
    });

    const aiResponseText = response.text || "Sorry, I couldn't generate a response.";

    // Update memory
    chatHistory.push({ role: 'user', parts: [{ text: message }] });
    chatHistory.push({ role: 'model', parts: [{ text: aiResponseText }] });

    // Keep only last 10 messages (5 interactions)
    if (chatHistory.length > 10) {
      chatHistory = chatHistory.slice(chatHistory.length - 10);
    }

    res.json({ reply: aiResponseText });
  } catch (error) {
    console.error("Chat generation error:", error);
    res.status(500).json({ 
      error: "An error occurred while generating the response", 
      details: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
