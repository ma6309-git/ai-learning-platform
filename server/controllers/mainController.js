const User = require('../models/User');
const Category = require('../models/Category');
const SubCategory = require('../models/SubCategory');
const Prompt = require('../models/Prompt');
const { generateLesson } = require('../services/aiService');

// 1. יצירת משתמש חדש
exports.registerUser = async (req, res) => {
    try {
        const { name, phone } = req.body;
        const newUser = new User({ name, phone });
        await newUser.save();
        res.status(201).json(newUser);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// 2. שליפת כל הקטגוריות
exports.getCategories = async (req, res) => {
    const categories = await Category.find();
    res.json(categories);
};

// 3. שליחת שאלה ל-AI ושמירה
exports.askAI = async (req, res) => {
    try {
        const { user_id, category_id, sub_category_id, prompt } = req.body;
        
        // פנייה ל-AI
        const aiResponse = await generateLesson(prompt);
        
        // שמירה בבסיס הנתונים
        const newPrompt = new Prompt({
            user_id, category_id, sub_category_id, prompt, response: aiResponse
        });
        await newPrompt.save();
        
        res.json(newPrompt);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// 4. היסטוריה של משתמש
exports.getUserHistory = async (req, res) => {
    const history = await Prompt.find({ user_id: req.params.userId })
        .populate('category_id sub_category_id'); // מוסיף את שמות הקטגוריות במקום רק ID
    res.json(history);
};

// 5. פאנל אדמין - כל המשתמשים וההיסטוריה שלהם
exports.getAdminData = async (req, res) => {
    try {
        // אנחנו נבקש מה-Frontend לשלוח לנו את ה-ID של המשתמש ב-Header (כותרת) של הבקשה
        const adminId = req.headers['admin-id']; 

        if (!adminId) {
            return res.status(403).json({ message: "Access Denied: No ID provided" });
        }

        // מחפשים את המשתמש שמבקש את המידע
        const requester = await User.findById(adminId);

        // בדיקה: האם המשתמש קיים והאם הוא אדמין?
        if (!requester || requester.role !== 'admin') {
            console.log(`Unauthorized access attempt by: ${requester?.name || 'Unknown'}`);
            return res.status(403).json({ message: "Access Denied: Admins only!" });
        }

        // אם הכל תקין - שולפים את המידע
        const prompts = await Prompt.find().populate('user_id');
        res.json(prompts);
        
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 1. כניסה (Login)
exports.loginUser = async (req, res) => {
    try {
        const { phone } = req.body;
        const user = await User.findOne({ phone });

        if (!user) {
            // מחזירים שגיאה ספציפית שהמשתמש לא קיים
            return res.status(404).json({ message: "USER_NOT_FOUND" });
        }

        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 2. הרשמה (Register)
exports.registerUser = async (req, res) => {
    try {
        const { name, phone } = req.body;
        
        // בדיקה אם הטלפון תפוס כבר
        const existingUser = await User.findOne({ phone });
        if (existingUser) {
            return res.status(400).json({ message: "הטלפון כבר רשום במערכת" });
        }

        const newUser = new User({ name, phone });
        await newUser.save();
        res.status(201).json(newUser);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getSubCategories = async (req, res) => {
    try {
        const subCats = await SubCategory.find({ category_id: req.params.categoryId });
        res.json(subCats);
    } catch (err) { res.status(500).json({ error: err.message }); }
};