import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { resetVoucher } from './store/slices/voucherSlice';
import HeaderForm from './components/HeaderForm';
import DetailTable from './components/DetailTable';
import VoucherPrint from './components/VoucherPrint';

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { header, details } = useSelector((state) => state.voucher);
  const printRef = useRef();

  const API_BASE = 'http://127.0.0.1:5000/api';

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get(`${API_BASE}/items`);
      if (res.data.length === 0) {
        // Auto-seed if empty for demo purposes
        await axios.post(`${API_BASE}/seed-items`);
        const seeded = await axios.get(`${API_BASE}/items`);
        setItems(seeded.data);
      } else {
        setItems(res.data);
      }
    } catch (err) {
      console.error('Error fetching items:', err);
    }
  };

  const handleSave = async () => {
    // Validation
    if (!header.ac_name.trim()) {
      alert('Please enter Account Name');
      return;
    }
    const invalidDetails = details.some(d => !d.item_code || d.qty <= 0 || d.rate < 0);
    if (invalidDetails) {
      alert('Please fill all item details correctly (Code, Qty > 0, Rate >= 0)');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        header: header,
        details: details
      };
      const res = await axios.post(`${API_BASE}/voucher`, payload);
      alert(`Voucher Saved Successfully! Voucher No: ${res.data.vr_no}`);
      dispatch(resetVoucher());
    } catch (err) {
      console.error('Error saving voucher:', err);
      alert('Failed to save voucher. See console for details.');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <div className="container no-print">
        <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <h1 style={{ color: 'var(--primary-color)', fontSize: '2.5rem' }}>Sales Entry</h1>
          <p style={{ color: 'var(--text-secondary)' }}>New Generation Voucher System</p>
        </header>

        <HeaderForm />

        <DetailTable items={items} />

        <div className="card flex-end" style={{ marginTop: '2rem' }}>
          <div style={{ marginRight: 'auto', alignSelf: 'center', color: '#64748b' }}>
            Total Items: {details.length} | Grand Total: {header.ac_amt.toFixed(2)}
          </div>
          <button className="btn btn-secondary" onClick={handlePrint} style={{ background: '#e2e8f0', color: '#334155' }}>
            🖨️ Print Voucher
          </button>
          <button className="btn btn-primary" onClick={handleSave} disabled={loading}>
            {loading ? 'Saving...' : '💾 Save Voucher'}
          </button>
        </div>
      </div>

      {/* Print View */}
      <VoucherPrint ref={printRef} />
    </>
  );
}

export default App;
