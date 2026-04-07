require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_KEY);

const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
});

async function generateContent(prompt) {
    try {
        const result = await model.generateContent(prompt);

        const text =
            result?.response?.candidates?.[0]?.content?.parts?.[0]?.text || "";

        console.log("AI Response:", text);

        return text;
    } catch (error) {
        console.error("Gemini Error:", error);
        return "Error generating response";
    }
}

module.exports = generateContent;