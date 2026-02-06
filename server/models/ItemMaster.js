const mongoose = require('mongoose');

const itemMasterSchema = new mongoose.Schema({
    item_code: { type: String, required: true, unique: true, maxLength: 20 },
    item_name: { type: String, required: true, maxLength: 200 }
});

module.exports = mongoose.model('ItemMaster', itemMasterSchema);
