import { createSlice } from '@reduxjs/toolkit';


const initialState = { items: {} };


const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const p = action.payload;
            const id = String(p.id);
            if (!state.items[id]) state.items[id] = { product: p, qty: 0 };
            state.items[id].qty += 1;
        },
        removeFromCart: (state, action) => {
            delete state.items[String(action.payload)];
        },
        setQuantity: (state, action) => {
            const { id, qty } = action.payload;
            if (state.items[String(id)]) state.items[String(id)].qty = Math.max(0, qty);
            if (state.items[String(id)] && state.items[String(id)].qty === 0) delete state.items[String(id)];
        },
        clearCart: (state) => { state.items = {}; },
    },
});


export const { addToCart, removeFromCart, setQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;