import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateHeader } from '../store/slices/voucherSlice';

const HeaderForm = () => {
    const dispatch = useDispatch();
    const header = useSelector((state) => state.voucher.header);

    const handleChange = (e) => {
        const { name, value } = e.target;
        dispatch(updateHeader({ field: name, value }));
    };

    return (
        <div className="card">
            <div className="section-title">Header Details</div>
            <div className="form-row">
                <div className="form-col">
                    <label>Voucher No</label>
                    <input
                        type="text"
                        value={header.vr_no || '(Auto)'}
                        readOnly
                        placeholder="Auto Generated"
                        style={{ backgroundColor: '#f1f5f9' }}
                    />
                </div>
                <div className="form-col">
                    <label>Voucher Date</label>
                    <input
                        type="date"
                        name="vr_date"
                        value={header.vr_date ? header.vr_date.split('T')[0] : ''}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-col">
                    <label>Status</label>
                    <select name="status" value={header.status} onChange={handleChange}>
                        <option value="A">Active</option>
                        <option value="I">Inactive</option>
                    </select>
                </div>
            </div>
            <div className="form-row mt-4">
                <div className="form-col" style={{ flex: 2 }}>
                    <label>Account Name</label>
                    <input
                        type="text"
                        name="ac_name"
                        value={header.ac_name}
                        onChange={handleChange}
                        placeholder="Enter User Name"
                    />
                </div>
                <div className="form-col">
                    <label>Total Amount</label>
                    <input
                        type="number"
                        value={header.ac_amt}
                        readOnly
                        style={{ backgroundColor: '#f1f5f9', fontWeight: 'bold' }}
                    />
                </div>
            </div>
        </div>
    );
};

export default HeaderForm;
