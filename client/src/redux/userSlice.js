import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// כתובת ה-API של השרת שלנו
const API_URL = 'http://localhost:5000/api';

/**
 * --- פעולות אסינכרוניות (Thunks) ---
 */

// 1. פקודת כניסה (Login)
// שולחת את מספר הטלפון לשרת ובודקת אם המשתמש קיים.
// במידה ולא, היא מחזירה שגיאה מיוחדת כדי שנדע להציע הרשמה.
export const loginUser = createAsyncThunk('user/login', async (data, { rejectWithValue }) => {
    try {
        const response = await axios.post(`${API_URL}/login`, data);
        return response.data; // מחזיר את אובייקט המשתמש (כולל תפקיד ו-ID)
    } catch (err) {
        // במידה והשרת החזיר שגיאה (כמו 404), אנחנו מעבירים אותה הלאה
        return rejectWithValue(err.response.data);
    }
});

// 2. פקודת הרשמה (Register)
// יוצרת משתמש חדש בבסיס הנתונים עם שם ומספר טלפון.
export const registerUser = createAsyncThunk('user/register', async (data, { rejectWithValue }) => {
    try {
        const response = await axios.post(`${API_URL}/register`, data);
        return response.data;
    } catch (err) {
        return rejectWithValue(err.response.data);
    }
});

/**
 * --- הגדרת ה-Slice ---
 */
const userSlice = createSlice({
    name: 'user',
    initialState: { 
        userInfo: null,      // פרטי המשתמש המחובר (שם, טלפון, תפקיד)
        loading: false,      // מצב טעינה בזמן פנייה לשרת
        error: null,         // הודעות שגיאה כלליות
        userNotFound: false  // דגל מיוחד למקרה שהמשתמש לא נמצא (מציג את הצעת ההרשמה ב-UI)
    },
    reducers: {
        // ניקוי שגיאות - שימושי כשעוברים בין מסכים בתוך ה-Auth
        clearError: (state) => { 
            state.error = null; 
            state.userNotFound = false; 
        },
        // יציאה מהמערכת - מוחק את פרטי המשתמש מהזיכרון
        logout: (state) => { 
            state.userInfo = null; 
        }
    },
    extraReducers: (builder) => {
        builder
            // --- טיפול בכניסה (Login) ---
            
            // כשהבקשה בדרך לשרת - מפעילים טעינה ומנקים שגיאות קודמות
            .addCase(loginUser.pending, (state) => { 
                state.loading = true; 
                state.error = null; 
            })
            // כניסה הצליחה - שומרים את פרטי המשתמש ומכבים טעינה
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.userInfo = action.payload;
            })
            // כניסה נכשלה - בודקים אם המשתמש לא קיים או שזו שגיאה אחרת
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                if (action.payload?.message === "USER_NOT_FOUND") {
                    // המקרה שבו המשתמש לא קיים - נפעיל את ההודעה הכתומה במסך הכניסה
                    state.userNotFound = true;
                } else {
                    state.error = "שגיאה בכניסה למערכת";
                }
            })

            // --- טיפול בהרשמה (Register) ---
            
            // לאחר הרשמה מוצלחת - השרת מחזיר את המשתמש החדש ואנחנו "מחברים" אותו מיד
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false;
                state.userInfo = action.payload;
            });
    }
});

// ייצוא הפעולות לשימוש בקומפוננטת Auth
export const { clearError, logout } = userSlice.actions;
export default userSlice.reducer;