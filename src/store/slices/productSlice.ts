import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../../types';

interface ProductState {
  items: Product[];
  loading: boolean;
}

const initialState: ProductState = {
  items: [
    { id: '1', name: 'Premium Rice', description: 'High quality long grain rice', price: 120, category: 'Grains', stock: 500, image: 'https://picsum.photos/seed/rice/400/300' },
    { id: '2', name: 'Ceylon Tea', description: 'Pure ceylon black tea', price: 450, category: 'Beverages', stock: 200, image: 'https://picsum.photos/seed/tea/400/300' },
    { id: '3', name: 'Coconut Oil', description: 'Organic cold pressed coconut oil', price: 850, category: 'Oil', stock: 150, image: 'https://picsum.photos/seed/oil/400/300' },
    { id: '4', name: 'Spices Mix', description: 'Authentic island spice blend', price: 300, category: 'Spices', stock: 300, image: 'https://picsum.photos/seed/spices/400/300' },
  ],
  loading: false,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
    },
  },
});

export const { setProducts } = productSlice.actions;
export default productSlice.reducer;
