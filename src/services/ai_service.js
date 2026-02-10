const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash"
});

const askAI = async (question) => {
  try {

    if (!question || typeof question !== "string") {
      return "UNKNOWN";
    }

    const prompt = `Answer in exactly ONE WORD only. No explanation. Question: ${question}`;

    const result = await model.generateContent(prompt);
    const text = result?.response?.text();

    if (!text) {
      return "UNKNOWN";
    }

    return text.trim().split(/\s+/)[0].replace(/[^\w]/g, "");
  } catch (err) {
    console.error("AI Service Error:", err.message);
    return "UNKNOWN";
  }
};

module.exports = {
  askAI
};
