// Generates an easy-to-read unique id e.g. NV-20251117-1A2B3C
function randomHex(len = 6) {
  const chars = '0123456789ABCDEF';
  let s = '';
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

module.exports = function generateUniqueId() {
  const date = new Date().toISOString().slice(0,10).replace(/-/g,'');
  return `NV-${date}-${randomHex(6)}`;
};
