const express = require('express');
const router = express.Router();
const User = require('../models/User');
const generateUniqueId = require('../utils/generateId');
const generateQrForUniqueId = require('../utils/qrGenerator');

const BASE_URL = process.env.BASE_URL || 'http://localhost:5000';

// Admin form
router.get('/admin', async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 }).limit(200).lean();
    res.render('admin_form', { users });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Create user (POST) — creates uniqueId + QR and stores in DB
router.post('/api/users', async (req, res) => {
  try {
    const { name, course } = req.body;
    if (!name || !course) return res.status(400).json({ error: 'name and course required' });

    const uniqueId = generateUniqueId();

    // generate qr image and get path
    const qrPath = await generateQrForUniqueId(uniqueId, BASE_URL);

    const user = new User({ name, course, uniqueId, qrPath });
    await user.save();

    return res.json({
      message: 'User created',
      user: {
        id: user._id,
        name: user.name,
        course: user.course,
        uniqueId: user.uniqueId,
        qrPath: user.qrPath,
        verifyUrl: `${BASE_URL.replace(/\/$/, '')}/verify?id=${encodeURIComponent(user.uniqueId)}`
      }
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Simple API to list users (json)
router.get('/api/users', async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 }).lean();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Verification page (public)
router.get('/verify', async (req, res) => {
  try {
    const id = req.query.id;
    if (!id) return res.status(400).send('Missing id');

    const user = await User.findOne({ uniqueId: id }).lean();
    if (!user) {
      return res.render('verify', { found: false, id });
    }
    // return rendered verification page
    return res.render('verify', { found: true, user });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
