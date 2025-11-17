const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  course: { type: String, required: true },
  uniqueId: { type: String, required: true, unique: true },
  qrPath: { type: String },    // relative path /qr/<id>.png
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
