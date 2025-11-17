require('dotenv').config();
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const connectDB = require('./config/db');
const userRoutes = require('./routes/users');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// static: qr images
app.use('/qr', express.static(path.join(__dirname, 'uploads', 'qr')));
app.use('/public', express.static(path.join(__dirname, 'public')));

// routes
app.use('/', userRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
