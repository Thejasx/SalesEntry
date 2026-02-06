import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addDetailRow, removeDetailRow, updateDetailRow } from '../store/slices/voucherSlice';

const DetailTable = ({ items = [] }) => {
    const dispatch = useDispatch();
    const details = useSelector((state) => state.voucher.details);

    const handleRowChange = (index, field, value) => {
        dispatch(updateDetailRow({ index, field, value }));

        // Auto-populate item name if item_code changes
        if (field === 'item_code') {
            const selectedItem = items.find(i => i.item_code === value);
            if (selectedItem) {
                dispatch(updateDetailRow({ index, field: 'item_name', value: selectedItem.item_name }));
            }
        }
    };

    return (
        <div className="card">
            <div className="section-title">
                <span>Item Details</span>
                <button className="btn btn-sm btn-primary" onClick={() => dispatch(addDetailRow())} style={{ marginLeft: 'auto' }}>
                    + Add Row
                </button>
            </div>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th style={{ width: '50px' }}>Sr.</th>
                            <th style={{ width: '150px' }}>Item Code</th>
                            <th style={{ width: '200px' }}>Item Name</th>
                            <th>Description</th>
                            <th style={{ width: '100px' }}>Qty</th>
                            <th style={{ width: '120px' }}>Rate</th>
                            <th style={{ width: '120px' }}>Amount</th>
                            <th style={{ width: '80px' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {details.map((row, index) => (
                            <tr key={index}>
                                <td className="text-center">{index + 1}</td>
                                <td>
                                    <input
                                        list={`items-${index}`}
                                        value={row.item_code}
                                        onChange={(e) => handleRowChange(index, 'item_code', e.target.value)}
                                        placeholder="Code"
                                    />
                                    <datalist id={`items-${index}`}>
                                        {items.map(item => (
                                            <option key={item.item_code} value={item.item_code}>{item.item_name}</option>
                                        ))}
                                    </datalist>
                                </td>
                                <td>
                                    <input
                                        type="text"
                                        value={row.item_name}
                                        onChange={(e) => handleRowChange(index, 'item_name', e.target.value)}
                                        readOnly
                                        style={{ backgroundColor: '#f8fafc' }}
                                    />
                                </td>
                                <td>
                                    <input
                                        type="text"
                                        value={row.description}
                                        onChange={(e) => handleRowChange(index, 'description', e.target.value)}
                                        placeholder="Description"
                                    />
                                </td>
                                <td>
                                    <input
                                        type="number"
                                        value={row.qty}
                                        onChange={(e) => handleRowChange(index, 'qty', Number(e.target.value))}
                                        min="1"
                                    />
                                </td>
                                <td>
                                    <input
                                        type="number"
                                        value={row.rate}
                                        onChange={(e) => handleRowChange(index, 'rate', Number(e.target.value))}
                                        min="0"
                                    />
                                </td>
                                <td>
                                    {(row.qty * row.rate).toFixed(2)}
                                </td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => dispatch(removeDetailRow(index))}
                                        disabled={details.length === 1}
                                    >
                                        ×
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DetailTable;
