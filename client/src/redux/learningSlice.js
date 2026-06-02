import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// כתובת הבסיס של השרת שלנו
const API_URL = "http://localhost:5000/api";

/** 
 * --- פעולות אסינכרוניות (Thunks) ---
 * פעולות אלו מבצעות פניות ל-API בשרת ומחזירות נתונים
 */

// 1. הבאת כל הקטגוריות הראשיות (למשל: מדע, היסטוריה) מהשרת
export const fetchCategories = createAsyncThunk(
  "learning/fetchCategories",
  async () => {
    const response = await axios.get(`${API_URL}/categories`);
    return response.data;
  }
);

// 2. שליחת שאלה לבינה המלאכותית
// הפעולה שולחת את השאלה, הקטגוריה והמשתמש, ומקבלת בחזרה את התשובה מה-AI
export const askAI = createAsyncThunk("learning/askAI", async (promptData) => {
  const response = await axios.post(`${API_URL}/ask`, promptData);
  return response.data; // מחזיר אובייקט הכולל את השאלה והתשובה
});

// 3. הבאת תתי-קטגוריות עבור קטגוריה ספציפית שנבחרה
export const fetchSubCategories = createAsyncThunk(
  "learning/fetchSubCategories",
  async (categoryId) => {
    const response = await axios.get(`${API_URL}/subcategories/${categoryId}`);
    return response.data;
  }
);

// 4. משיכת היסטוריית הלמידה האישית של משתמש ספציפי לפי ה-ID שלו
export const fetchUserHistory = createAsyncThunk(
  "learning/fetchUserHistory",
  async (userId) => {
    const response = await axios.get(`${API_URL}/history/${userId}`);
    return response.data;
  }
);

// 5. משיכת נתונים עבור פאנל הניהול (אדמין בלבד)
// הפעולה משתמשת ב-getState כדי למשוך את ה-ID של המשתמש מה-Slice של המשתמשים
// ושולחת אותו ב-Headers כדי שהשרת יאשר את הגישה
export const fetchAdminData = createAsyncThunk(
  'learning/fetchAdminData', 
  async (_, { getState, rejectWithValue }) => {
    try {
        const userId = getState().user.userInfo._id;
        const response = await axios.get(`${API_URL}/admin`, {
            headers: {
                'admin-id': userId // אימות אבטחה בצד השרת
            }
        });
        return response.data;
    } catch (err) {
        // במקרה של שגיאת אבטחה (למשל 403), נחזיר את הודעת השגיאה
        return rejectWithValue(err.response.data);
    }
  }
);

/**
 * --- הגדרת ה-Slice ---
 * ניהול ה-State והעדכון שלו בעקבות הפעולות למעלה
 */
const learningSlice = createSlice({
  name: "learning",
  initialState: {
    categories: [],      // רשימת קטגוריות ראשיות
    subCategories: [],   // תתי-קטגוריות של הקטגוריה שנבחרה
    aiResponse: null,    // התשובה האחרונה שהתקבלה מה-AI
    userHistory: [],     // היסטוריית למידה של המשתמש המחובר
    adminData: [],       // כל השאלות של כל המשתמשים (עבור המנהל)
    loading: false,      // מצב טעינה (לחיווי ויזואלי ב-UI)
  },
  reducers: {
    // פעולה מקומית לניקוי תשובת ה-AI (למשל כשעוברים בין נושאים)
    resetAIResponse: (state) => {
      state.aiResponse = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // עדכון ה-State כשהקטגוריות מגיעות מהשרת
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      
      // מצב המתנה בזמן שה-AI חושב
      .addCase(askAI.pending, (state) => {
        state.loading = true;
      })
      // שמירת תשובת ה-AI כשהיא חוזרת בהצלחה
      .addCase(askAI.fulfilled, (state, action) => {
        state.loading = false;
        state.aiResponse = action.payload;
      })

      // שמירת תתי-הקטגוריות
      .addCase(fetchSubCategories.fulfilled, (state, action) => {
        state.subCategories = action.payload;
      })

      // עדכון היסטוריית המשתמש
      .addCase(fetchUserHistory.fulfilled, (state, action) => {
        state.userHistory = action.payload;
      })

      // עדכון נתוני האדמין
      .addCase(fetchAdminData.fulfilled, (state, action) => {
        state.adminData = action.payload;
      });
  },
});

// ייצוא הפעולות וה-Reducer לשימוש ב-Store ובקומפוננטות
export const { resetAIResponse } = learningSlice.actions;
export default learningSlice.reducer;