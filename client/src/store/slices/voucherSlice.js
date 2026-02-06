import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    header: {
        vr_no: '',
        vr_date: new Date().toISOString().split('T')[0],
        ac_name: '',
        ac_amt: 0,
        status: 'A',
    },
    details: [
        { item_code: '', item_name: '', description: '', qty: 0, rate: 0 }
    ],
};

const voucherSlice = createSlice({
    name: 'voucher',
    initialState,
    reducers: {
        updateHeader: (state, action) => {
            const { field, value } = action.payload;
            state.header[field] = value;
        },
        addDetailRow: (state) => {
            state.details.push({ item_code: '', item_name: '', description: '', qty: 0, rate: 0 });
        },
        removeDetailRow: (state, action) => {
            const index = action.payload;
            if (state.details.length > 1) {
                state.details.splice(index, 1);
            }
        },
        updateDetailRow: (state, action) => {
            const { index, field, value } = action.payload;
            state.details[index][field] = value;

            // Recalculate Header Amount (ac_amt)
            const total = state.details.reduce((sum, row) => sum + (Number(row.qty) * Number(row.rate)), 0);
            state.header.ac_amt = total;
        },
        setVoucherData: (state, action) => {
            return action.payload;
        },
        resetVoucher: () => initialState
    },
});

export const { updateHeader, addDetailRow, removeDetailRow, updateDetailRow, setVoucherData, resetVoucher } = voucherSlice.actions;
export default voucherSlice.reducer;
