const mongoose = require('mongoose');

const detailSchema = new mongoose.Schema({
    vr_no: { type: Number, required: true }, // Foreign Key to Header
    sr_no: { type: Number, required: true },
    item_code: { type: String, required: true, maxLength: 20 },
    item_name: { type: String, required: true, maxLength: 200 },
    description: { type: String, maxLength: 3000 },
    qty: { type: Number, required: true },
    rate: { type: Number, required: true }
});

// Compound index to ensure uniqueness of sr_no within a voucher
detailSchema.index({ vr_no: 1, sr_no: 1 }, { unique: true });

module.exports = mongoose.model('Detail', detailSchema);
