const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);
app.use('/uploads', express.static(uploadDir));

const storage = multer.diskStorage({
    destination: (req, file, cb) => { cb(null, uploadDir); },
    filename: (req, file, cb) => { cb(null, `${Date.now()}-${file.originalname}`); }
});
const upload = multer({ storage });

mongoose.connect('mongodb://127.0.0.1:27017/cityhelp_db')
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error(err));

const ReportSchema = new mongoose.Schema({
    title: { type: String, required: true },
    category: String,
    priority: String,
    userEmail: String,
    status: { type: String, default: 'En attente' },
    description: String,
    lat: Number,
    lng: Number,
    imageUrl: String,
    images: [{ type: String }],
    createdAt: { type: Date, default: Date.now }
});
const Report = mongoose.model('Report', ReportSchema);

// Message Schema
const messageSchema = new mongoose.Schema({
  sender: String,
  senderName: String,
  text: String,
  timestamp: { type: Date, default: Date.now }
});
const Message = mongoose.model('Message', messageSchema);

app.get('/api/reports', async (req, res) => {
    const reports = await Report.find().sort({ createdAt: -1 });
    res.json(reports);
});

app.post('/api/reports', upload.array('images', 5), async (req, res) => {
    const images = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];
    const newReport = new Report({ ...req.body, images, imageUrl: images[0] });
    await newReport.save();
    res.status(201).json(newReport);
});

app.get('/api/messages', async (req, res) => {
    const messages = await Message.find().sort({ timestamp: 1 });
    res.json(messages);
});

app.post('/api/messages', async (req, res) => {
    const newMessage = new Message(req.body);
    await newMessage.save();
    res.status(201).json(newMessage);
});

app.listen(5000, () => console.log('🚀 Server running on port 5000'));