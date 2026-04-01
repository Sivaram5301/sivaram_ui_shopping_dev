const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');

require('./models/model');
const api = require('./routes/api');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/crud';

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

app.get('/health', (req, res) => {
    res.status(200).json({ ok: true, mongoReadyState: mongoose.connection.readyState });
});

app.use('/api', api);

async function start() {
    try {
        await mongoose.connect(MONGODB_URI, {
            serverSelectionTimeoutMS: 5000
        });
        console.log('mongodb connected');

        app.listen(PORT, () => {
            console.log('ready on port %d', PORT);
        });
    } catch (err) {
        console.error('mongo failed', err);
        process.exit(1);
    }
}

if (require.main === module) {
    start();
}

module.exports = { app, start };

