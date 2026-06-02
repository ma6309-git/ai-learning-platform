// ייבוא המודלים - הגדרות המבנה של בסיס הנתונים
const User = require('../models/User');
const Category = require('../models/Category');
const SubCategory = require('../models/SubCategory');
const Prompt = require('../models/Prompt');
// ייבוא שירות ה-AI שמתקשר עם OpenAI
const { generateLesson } = require('../services/aiService');

/**
 * 1. כניסה למערכת (Login)
 * בודק אם מספר הטלפון קיים במסד הנתונים.
 */
exports.loginUser = async (req, res) => {
    try {
        const { phone } = req.body;
        // חיפוש משתמש לפי מספר טלפון
        const user = await User.findOne({ phone });

        if (!user) {
            // אם המשתמש לא נמצא, מחזירים שגיאה 404 עם קוד ספציפי ל-Frontend
            return res.status(404).json({ message: "USER_NOT_FOUND" });
        }

        // אם נמצא, מחזירים את אובייקט המשתמש המלא
        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * 2. הרשמה של משתמש חדש (Register)
 * בודק שהטלפון לא תפוס, ויוצר משתמש חדש.
 */
exports.registerUser = async (req, res) => {
    try {
        const { name, phone } = req.body;
        
        // בדיקה מקדימה: האם כבר קיים משתמש עם הטלפון הזה?
        const existingUser = await User.findOne({ phone });
        if (existingUser) {
            return res.status(400).json({ message: "הטלפון כבר רשום במערכת" });
        }

        // יצירת המשתמש ושמירתו
        const newUser = new User({ name, phone });
        await newUser.save();
        res.status(201).json(newUser);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * 3. שליפת כל הקטגוריות הראשיות
 * מחזיר את כל הרשימה (מדע, היסטוריה וכו') כדי להציג ב-Dashboard.
 */
exports.getCategories = async (req, res) => {
    try {
        const categories = await Category.find();
        res.json(categories);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * 4. שליפת תתי-קטגוריות לפי קטגוריית אב
 * מקבל מזהה (ID) של קטגוריה ומחזיר רק את הנושאים ששייכים אליה.
 */
exports.getSubCategories = async (req, res) => {
    try {
        const subCats = await SubCategory.find({ category_id: req.params.categoryId });
        res.json(subCats);
    } catch (err) { 
        res.status(500).json({ error: err.message }); 
    }
};

/**
 * 5. יצירת שיעור באמצעות ה-AI (הלב של המערכת)
 * מקבל את שאלת המשתמש, פונה ל-OpenAI, ושומר את התוצאה בבסיס הנתונים.
 */
exports.askAI = async (req, res) => {
    try {
        const { user_id, category_id, sub_category_id, prompt } = req.body;
        
        // שליחת השאלה לשירות ה-AI וקבלת התשובה (Lesson)
        const aiResponse = await generateLesson(prompt);
        
        // יצירת רשומה חדשה בטבלת ה-Prompts (היסטוריה)
        const newPrompt = new Prompt({
            user_id, 
            category_id, 
            sub_category_id, 
            prompt, 
            response: aiResponse // התשובה שחזרה מה-AI
        });
        
        await newPrompt.save();
        res.json(newPrompt);
    } catch (err) { 
        res.status(500).json({ error: err.message }); 
    }
};

/**
 * 6. שליפת היסטוריית למידה של משתמש ספציפי
 * משתמש ב-populate כדי להחליף את ה-IDs של הקטגוריות בשמות האמיתיים שלהן.
 */
exports.getUserHistory = async (req, res) => {
    try {
        const history = await Prompt.find({ user_id: req.params.userId })
            .sort({ created_at: -1 }) // סידור מהחדש לישן
            .populate('category_id sub_category_id'); 
        res.json(history);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * 7. פאנל ניהול (Admin Data) - מוגן!
 * בודק האם המבקש הוא אדמין לפני שהוא שולף את המידע של כל המשתמשים.
 */
exports.getAdminData = async (req, res) => {
    try {
        // משיכת ה-ID של המבקש מתוך ה-Headers של הבקשה (אבטחה)
        const adminId = req.headers['admin-id']; 

        if (!adminId) {
            return res.status(403).json({ message: "Access Denied: No ID provided" });
        }

        // חיפוש המשתמש בבסיס הנתונים כדי לוודא את התפקיד שלו
        const requester = await User.findById(adminId);

        // בדיקה: האם המשתמש קיים והאם הוא מוגדר כ-admin?
        if (!requester || requester.role !== 'admin') {
            return res.status(403).json({ message: "Access Denied: Admins only!" });
        }

        // אם הכל תקין - שולפים את כל השאלות של כל המשתמשים כולל פרטי המשתמש
        const prompts = await Prompt.find().populate('user_id');
        res.json(prompts);
        
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};