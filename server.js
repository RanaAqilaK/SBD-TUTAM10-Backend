const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dns = require("node:dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);
require('dotenv').config();

const app = express();
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:3000').split(',').map((origin) => origin.trim()).filter(Boolean);

// Middleware
app.use(express.json());
app.use(cors({
    origin: allowedOrigins,
    credentials: true,
}));

app.get('/health', (req, res) => {
    res.json({ success: true, message: 'OK' });
});

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

// Routes
app.use('/auth', require('./src/routes/auth'));
app.use('/todos', require('./src/routes/todos'));

// Global error handler
app.use((err, req, res, next) => {
    console.error(err);
    const status = err.status || err.statusCode || 500;
    res.status(status).json({ success: false, message: err.message || 'Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));