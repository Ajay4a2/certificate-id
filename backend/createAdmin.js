const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');

mongoose.connect('mongodb://localhost:27017/certificateDB')
.then(async () => {
    const hashedPass = await bcrypt.hash("admin123", 10);

    await Admin.create({
        email: "admin@certi.com",
        password: hashedPass
    });

    console.log("Admin created: admin@certi.com / admin123");
    process.exit();
});
