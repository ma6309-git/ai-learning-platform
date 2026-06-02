const express = require('express');
const router = express.Router();
// ייבוא הלוגיקה של השרת מתוך ה-Controller
const mainController = require('../controllers/mainController');

/**
 * --- נתיבי משתמשים (Authentication) ---
 */

// כניסה למערכת (Login) - בודק אם הטלפון קיים
router.post('/login', mainController.loginUser);

// הרשמה של משתמש חדש (Register)
router.post('/register', mainController.registerUser);

// יצירת משתמש (נתיב נוסף שתומך באותה לוגיקה של רישום)
router.post('/users', mainController.registerUser);

/**
 * --- נתיבי למידה ותוכן ---
 */

// שליפת רשימת הקטגוריות הראשיות (מדע, היסטוריה וכו')
router.get('/categories', mainController.getCategories);

// שליפת תתי-קטגוריות השייכות לקטגוריה ספציפית (לפי ה-ID שלה)
router.get('/subcategories/:categoryId', mainController.getSubCategories);

// שליחת שאלה לבינה המלאכותית ושמירת התשובה בבסיס הנתונים
router.post('/ask', mainController.askAI);

/**
 * --- נתיבי מידע וניהול ---
 */

// שליפת היסטוריית הלמידה האישית של משתמש ספציפי
router.get('/history/:userId', mainController.getUserHistory);

// שליפת כל הנתונים עבור פאנל הניהול (מוגן באמצעות בדיקת אבטחה בתוך ה-Controller)
router.get('/admin', mainController.getAdminData);

// ייצוא המודול כדי שנוכל להשתמש בו בקובץ השרת הראשי (server.js)
module.exports = router;