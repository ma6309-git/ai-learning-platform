const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true, unique: true },
    // הוספת השדה החדש
    role: { 
        type: String, 
        enum: ['user', 'admin'], 
        default: 'user' 
    }
});

module.exports = mongoose.model('User', userSchema);