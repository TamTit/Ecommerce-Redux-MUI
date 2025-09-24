import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { loginRequest } from '../api/api';


// For demo: try to login via real API, but fallback to mock
export const login = createAsyncThunk('auth/login', async ({ username, password }, { rejectWithValue }) => {
    try {
        const data = await loginRequest(username, password);
        // fakestoreapi returns token, but not user info — we'll store token
        return { username, token: data.token };
    } catch (err) {
        // fallback: accept any username/password but simulate token
        if (username && password) return { username, token: 'mock-token-' + Date.now() };
        return rejectWithValue('Invalid credentials');
    }
});


const authSlice = createSlice({
    name: 'auth',
    initialState: { user: null, token: null, status: 'idle', error: null },
    reducers: {
        logout: (state) => { state.user = null; state.token = null; },
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (s) => { s.status = 'loading'; })
            .addCase(login.fulfilled, (s, a) => { s.status = 'succeeded'; s.user = a.payload.username; s.token = a.payload.token; })
            .addCase(login.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload || a.error.message; });
    },
});


export const { logout } = authSlice.actions;
export default authSlice.reducer;