const express = require('express');
const router = express.Router();
const mainController = require('../controllers/mainController');

router.post('/users', mainController.registerUser);
router.get('/categories', mainController.getCategories);
router.post('/ask', mainController.askAI);
router.get('/history/:userId', mainController.getUserHistory);
router.get('/admin', mainController.getAdminData);
router.post('/login', mainController.loginUser); // נתיב חדש לכניסה
router.post('/register', mainController.registerUser);
router.get('/subcategories/:categoryId', mainController.getSubCategories);


module.exports = router;