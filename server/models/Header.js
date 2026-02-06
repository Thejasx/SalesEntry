const mongoose = require('mongoose');

const headerSchema = new mongoose.Schema({
    vr_no: { type: Number, required: true, unique: true },
    vr_date: { type: Date, required: true, default: Date.now },
    ac_name: { type: String, required: true, maxLength: 200 },
    ac_amt: { type: Number, required: true }, // Sum of detail_table qty * rate
    status: { type: String, enum: ['A', 'I'], default: 'A' }
});

module.exports = mongoose.model('Header', headerSchema);
