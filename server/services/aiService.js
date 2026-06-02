const { OpenAI } = require('openai');
require('dotenv').config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY, // את תצטרכי להוסיף מפתח כזה ב-env
});

const generateLesson = async (promptText) => {
    try {
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: `Teach me about: ${promptText}. Write it like a lesson.` }],
        });
        return completion.choices[0].message.content;
    } catch (error) {
        console.error("AI Error:", error);
        return "לא זמין כרגע";
    }
};

module.exports = { generateLesson };