import { configureStore } from '@reduxjs/toolkit';
import voucherReducer from './slices/voucherSlice';

export const store = configureStore({
    reducer: {
        voucher: voucherReducer,
    },
});
