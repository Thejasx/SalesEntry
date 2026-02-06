import React, { forwardRef } from 'react';
import { useSelector } from 'react-redux';

const VoucherPrint = forwardRef((props, ref) => {
    const { header, details } = useSelector((state) => state.voucher);

    return (
        <div ref={ref} className="print-container" style={{ padding: '2rem', display: 'none' }}>
            <style>{`
        @media print {
          .print-container { display: block !important; }
          body * { visibility: hidden; }
          .print-container, .print-container * { visibility: visible; }
          .print-container { position: absolute; left: 0; top: 0; width: 100%; }
        }
      `}</style>

            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h2>Sales Voucher</h2>
                <p>Voucher No: {header.vr_no || 'NA'} | Date: {header.vr_date?.split('T')[0]}</p>
            </div>

            <div style={{ marginBottom: '1rem' }}>
                <strong>Customer:</strong> {header.ac_name} <br />
                <strong>Status:</strong> {header.status === 'A' ? 'Active' : 'Inactive'}
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem' }}>
                <thead>
                    <tr style={{ background: '#eee' }}>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Sr</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Item</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Description</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Qty</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Rate</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Amount</th>
                    </tr>
                </thead>
                <tbody>
                    {details.map((row, idx) => (
                        <tr key={idx}>
                            <td style={{ border: '1px solid #ddd', padding: '8px' }}>{idx + 1}</td>
                            <td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.item_name}</td>
                            <td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.description}</td>
                            <td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.qty}</td>
                            <td style={{ border: '1px solid #ddd', padding: '8px' }}>{row.rate}</td>
                            <td style={{ border: '1px solid #ddd', padding: '8px' }}>{(row.qty * row.rate).toFixed(2)}</td>
                        </tr>
                    ))}
                    <tr>
                        <td colSpan="5" style={{ textAlign: 'right', padding: '8px', fontWeight: 'bold' }}>Total</td>
                        <td style={{ border: '1px solid #ddd', padding: '8px', fontWeight: 'bold' }}>
                            {details.reduce((sum, r) => sum + (r.qty * r.rate), 0).toFixed(2)}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
});

export default VoucherPrint;
