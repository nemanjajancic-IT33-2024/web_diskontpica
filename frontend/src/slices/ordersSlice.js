import { createSlice } from '@reduxjs/toolkit';

const loadOrders = () => {
  try {
    const stored = localStorage.getItem('dp_orders');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState: loadOrders(),
  reducers: {
    addOrder: (state, action) => {
      state.unshift(action.payload); // najnovija narudžbina prva
      localStorage.setItem('dp_orders', JSON.stringify(state));
    },
    clearOrders: (state) => {
      localStorage.removeItem('dp_orders');
      return [];
    },
  },
});

export const { addOrder, clearOrders } = ordersSlice.actions;
export default ordersSlice.reducer;
