require("dotenv").config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors({ origin: "http://localhost:3002" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running with Gemini REST 🚀");
});

app.post("/generate", async (req, res) => {
  const { title, skills, summary } = req.body;

  try {
    const prompt = `
Generate 5 strong resume bullet points for a ${title}.
Skills: ${skills}
Experience: ${summary}
Make them achievement-oriented.
`;
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
      }
    );

    const text =
      response.data.candidates[0].content.parts[0].text;

    res.json({ result: text });

  } catch (error) {
    console.error("Gemini REST Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Gemini API failed" });
  }
});

app.listen(5003, () => {
  console.log("Server running on port 5003 with Gemini REST");
});