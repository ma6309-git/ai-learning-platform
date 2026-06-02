import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const loginUser = createAsyncThunk('user/login', async (data, { rejectWithValue }) => {
    try {
        const response = await axios.post(`${API_URL}/login`, data);
        return response.data;
    } catch (err) {
        return rejectWithValue(err.response.data);
    }
});

export const registerUser = createAsyncThunk('user/register', async (data, { rejectWithValue }) => {
    try {
        const response = await axios.post(`${API_URL}/register`, data);
        return response.data;
    } catch (err) {
        return rejectWithValue(err.response.data);
    }
});

const userSlice = createSlice({
    name: 'user',
    initialState: { userInfo: null, loading: false, error: null, userNotFound: false },
    reducers: {
        clearError: (state) => { state.error = null; state.userNotFound = false; },
        logout: (state) => { state.userInfo = null; }
    },
    extraReducers: (builder) => {
        builder
            // Login cases
            .addCase(loginUser.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.userInfo = action.payload;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                if (action.payload?.message === "USER_NOT_FOUND") {
                    state.userNotFound = true;
                } else {
                    state.error = "שגיאה בכניסה למערכת";
                }
            })
            // Register cases
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false;
                state.userInfo = action.payload;
            });
    }
});

export const { clearError, logout } = userSlice.actions;
export default userSlice.reducer;