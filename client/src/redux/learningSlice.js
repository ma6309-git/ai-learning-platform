import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

// 1. הבאת כל הקטגוריות מהשרת
export const fetchCategories = createAsyncThunk(
  "learning/fetchCategories",
  async () => {
    const response = await axios.get(`${API_URL}/categories`);
    return response.data;
  },
);

// 2. שליחת שאלה ל-AI ושמירה בבסיס הנתונים
export const askAI = createAsyncThunk("learning/askAI", async (promptData) => {
  const response = await axios.post(`${API_URL}/ask`, promptData);
  return response.data; // מחזיר את השאלה + התשובה מה-AI
});

export const fetchSubCategories = createAsyncThunk(
  "learning/fetchSubCategories",
  async (categoryId) => {
    const response = await axios.get(
      `http://localhost:5000/api/subcategories/${categoryId}`,
    );
    return response.data;
  },
);

export const fetchUserHistory = createAsyncThunk(
  "learning/fetchUserHistory",
  async (userId) => {
    const response = await axios.get(
      `http://localhost:5000/api/history/${userId}`,
    );
    return response.data;
  },
);

export const fetchAdminData = createAsyncThunk(
  'learning/fetchAdminData', 
  async (_, { getState, rejectWithValue }) => {
    try {
        // מושכים את ה-ID של המשתמש הנוכחי מה-State של המשתמש
        const userId = getState().user.userInfo._id;

        const response = await axios.get('http://localhost:5000/api/admin', {
            headers: {
                'admin-id': userId // שולחים את ה-ID בתוך ה-Headers
            }
        });
        return response.data;
    } catch (err) {
        // אם השרת החזיר 403 (חסום), נתפוס את השגיאה
        return rejectWithValue(err.response.data);
    }
  }
);

const learningSlice = createSlice({
  name: "learning",
  initialState: {
    categories: [],
    aiResponse: null,
    loading: false,
    subCategories: [],
    userHistory: [],
    adminData: [],
  },
  reducers: {
    resetAIResponse: (state) => {
      state.aiResponse = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      .addCase(askAI.pending, (state) => {
        state.loading = true;
      })
      .addCase(askAI.fulfilled, (state, action) => {
        state.loading = false;
        state.aiResponse = action.payload;
      })
      .addCase(fetchSubCategories.fulfilled, (state, action) => {
        state.subCategories = action.payload;
      })
      .addCase(fetchUserHistory.fulfilled, (state, action) => {
        state.userHistory = action.payload;
      })
      .addCase(fetchAdminData.fulfilled, (state, action) => {
        state.adminData = action.payload;
      });
  },
});

export const { resetAIResponse } = learningSlice.actions;
export default learningSlice.reducer;
