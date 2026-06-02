// ייבוא הספרייה הרשמית של OpenAI
const { OpenAI } = require('openai');
// טעינת משתני הסביבה (כדי שנוכל לקרוא את ה-API KEY מהקובץ .env)
require('dotenv').config();

/**
 * אתחול הלקוח של OpenAI.
 * המפתח (API KEY) נלקח מתוך משתני הסביבה כדי לשמור על אבטחה 
 * ולא לחשוף אותו בתוך הקוד עצמו.
 */
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY, 
});

/**
 * פונקציה ליצירת שיעור (Lesson Generation).
 * @param {string} promptText - הנושא שהמשתמש הזין בתיבת הטקסט.
 * @returns {string} - התוכן שה-AI ייצר או הודעת שגיאה במקרה של תקלה.
 */
const generateLesson = async (promptText) => {
    try {
        /**
         * פנייה למודל gpt-3.5-turbo.
         * אנחנו מגדירים ל-AI "תפקיד" בתוך ה-content: 
         * אנחנו לא רק שולחים את השאלה, אלא מבקשים ממנו לכתוב את התשובה בצורה של שיעור מלמד.
         */
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                { 
                    role: "user", 
                    content: `Teach me about: ${promptText}. Write it like a lesson.` 
                }
            ],
        });

        // החזרת הטקסט שנוצר על ידי המודל מתוך מערך התשובות (choices)
        return completion.choices[0].message.content;

    } catch (error) {
        /**
         * טיפול בשגיאות:
         * במידה ויש בעיה במפתח, בחשבון (חוסר קרדיט) או בחיבור לאינטרנט - 
         * נדפיס את השגיאה לטרמינל ונחזיר הודעה ידידותית למשתמש כדי שהאפליקציה לא תקרוס.
         */
        console.error("AI Error:", error);
        return "שירות הבינה המלאכותית לא זמין כרגע. אנא נסה שוב מאוחר יותר.";
    }
};

// ייצוא הפונקציה כדי שנוכל להשתמש בה בתוך ה-Controller
module.exports = { generateLesson };