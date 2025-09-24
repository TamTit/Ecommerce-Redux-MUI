import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../api/api';


export const loadProducts = createAsyncThunk('products/load', async (_, { rejectWithValue }) => {
    try {
        const data = await api.fetchProducts();
        return data;
    } catch (err) {
        // fallback to local mock
        const fallback = [
            { id: 1, title: 'Fallback Tee', price: 199000, description: 'Fallback product', image: 'https://picsum.photos/seed/f1/400/300' },
        ];
        return rejectWithValue(fallback);
    }
});


export const loadProductById = createAsyncThunk('products/loadById', async (id, { rejectWithValue }) => {
    try {
        const data = await api.fetchProductById(id);
        return data;
    } catch (err) {
        return rejectWithValue({ message: 'Failed to load product' });
    }
});


const productsSlice = createSlice({
    name: 'products',
    initialState: { items: [], status: 'idle', error: null, current: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loadProducts.pending, (state) => { state.status = 'loading'; })
            .addCase(loadProducts.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload; })
            .addCase(loadProducts.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload; })
            .addCase(loadProductById.pending, (state) => { state.current = null; })
            .addCase(loadProductById.fulfilled, (state, action) => { state.current = action.payload; })
            .addCase(loadProductById.rejected, (state) => { state.current = null; });
    },
});


export default productsSlice.reducer;