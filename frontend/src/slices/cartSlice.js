import { createSlice } from '@reduxjs/toolkit';

const loadCart = () => {
  try {
    const stored = localStorage.getItem('dp_cart');
    return stored ? JSON.parse(stored) : { cartItems: [], shippingAddress: {}, paymentMethod: 'pouzecem' };
  } catch {
    return { cartItems: [], shippingAddress: {}, paymentMethod: 'pouzecem' };
  }
};

const saveCart = (state) => {
  localStorage.setItem('dp_cart', JSON.stringify(state));
  return state;
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: loadCart(),
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.cartItems.find((x) => x._id === item._id);
      if (existing) {
        state.cartItems = state.cartItems.map((x) =>
          x._id === existing._id ? { ...x, qty: x.qty + 1 } : x
        );
      } else {
        state.cartItems = [...state.cartItems, { ...item, qty: 1 }];
      }
      return saveCart(state);
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter((x) => x._id !== action.payload);
      return saveCart(state);
    },
    updateCartQty: (state, action) => {
      const { id, qty } = action.payload;
      if (qty < 1) {
        state.cartItems = state.cartItems.filter((x) => x._id !== id);
      } else {
        state.cartItems = state.cartItems.map((x) =>
          x._id === id ? { ...x, qty } : x
        );
      }
      return saveCart(state);
    },
    saveShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
      return saveCart(state);
    },
    savePaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
      return saveCart(state);
    },
    clearCartItems: (state) => {
      state.cartItems = [];
      return saveCart(state);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateCartQty,
  saveShippingAddress,
  savePaymentMethod,
  clearCartItems,
} = cartSlice.actions;

export default cartSlice.reducer;
