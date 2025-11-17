const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');

// LOGIN
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    req.session.adminId = admin._id;

    res.json({ message: "Login successful" });
});

// LOGOUT
router.post('/logout', (req, res) => {
    req.session.destroy(() => {
        res.json({ message: "Logged out" });
    });
});

// CHECK SESSION
router.get('/check', (req, res) => {
    res.json({ loggedIn: !!req.session.adminId });
});

module.exports = router;
