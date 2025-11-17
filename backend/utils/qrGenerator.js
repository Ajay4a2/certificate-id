const QRCode = require('qrcode');
const path = require('path');
const fs = require('fs');

const QR_DIR = path.join(__dirname, '..', 'uploads', 'qr');
if (!fs.existsSync(QR_DIR)) fs.mkdirSync(QR_DIR, { recursive: true });

/**
 * Generates QR image file for a given uniqueId and returns relative URL path.
 * qrUrl returned is: /qr/<filename>
 */
async function generateQrForUniqueId(uniqueId, baseUrl) {
  const verifyUrl = `${baseUrl.replace(/\/$/, '')}/verify?id=${encodeURIComponent(uniqueId)}`;
  const filename = `${uniqueId}.png`;
  const filePath = path.join(QR_DIR, filename);

  // generate PNG file.
  await QRCode.toFile(filePath, verifyUrl, { width: 300, margin: 1 });

  // return relative path for serving
  return `/qr/${filename}`;
}

module.exports = generateQrForUniqueId;
