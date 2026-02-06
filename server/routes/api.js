const express = require('express');
const router = express.Router();
const Header = require('../models/Header');
const Detail = require('../models/Detail');
const ItemMaster = require('../models/ItemMaster');

// Get all Items
router.get('/items', async (req, res) => {
    try {
        const items = await ItemMaster.find();
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create Voucher (Header + Details)
router.post('/voucher', async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        const { header, details } = req.body;

        // 1. Create Header
        // If vr_no is not provided, we need to generate one. 
        // For simplicity, let's look for the max vr_no and increment, or expect it from client.
        // User schema says numeric(18) PK.

        let vr_no = header.vr_no;
        if (!vr_no) {
            const lastHeader = await Header.findOne().sort({ vr_no: -1 }).session(session);
            vr_no = lastHeader ? lastHeader.vr_no + 1 : 1;
        }

        const newHeader = new Header({
            ...header,
            vr_no: vr_no
        });
        await newHeader.save({ session });

        // 2. Create Details
        const detailDocs = details.map((d, index) => ({
            ...d,
            vr_no: vr_no,
            sr_no: index + 1 // Auto-assign sr_no based on order
        }));

        await Detail.insertMany(detailDocs, { session });

        await session.commitTransaction();
        res.status(201).json({ message: 'Voucher saved successfully', vr_no });
    } catch (err) {
        await session.abortTransaction();
        console.error(err);
        res.status(500).json({ error: err.message });
    } finally {
        session.endSession();
    }
});

// Seed Items (Helper route)
router.post('/seed-items', async (req, res) => {
    try {
        const items = [
            { item_code: 'ITM001', item_name: 'Wireless Mouse' },
            { item_code: 'ITM002', item_name: 'Mechanical Keyboard' },
            { item_code: 'ITM003', item_name: 'Gaming Monitor' },
            { item_code: 'ITM004', item_name: 'USB-C Cable' },
            { item_code: 'ITM005', item_name: 'Laptop Stand' }
        ];
        await ItemMaster.deleteMany({});
        await ItemMaster.insertMany(items);
        res.json({ message: 'Items seeded' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
