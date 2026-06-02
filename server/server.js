const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const apiRoutes = require('./routes/api');
const app = express();

// הגדרות בסיסיות
app.use(cors()); // מאפשר ל-React לגשת לשרת
app.use(express.json()); // מאפשר לשרת לקרוא מידע שנשלח בפורמט JSON

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB locally!'))
    .catch((err) => console.error('Could not connect to MongoDB:', err));

    app.use('/api', apiRoutes);  
    
// בדיקה שהשרת עובד - כתובת ניסיון
app.get('/test', (req, res) => {
    res.send('השרת עובד בהצלחה!');
});



// הפעלת השרת על פורט 5000
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});