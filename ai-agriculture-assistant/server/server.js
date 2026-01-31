require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const authRoutes = require('./routes/auth');
const queryRoutes = require('./routes/query');
const weatherRoutes = require('./routes/weather');
const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/', (req, res) => {
  res.send('AI Agriculture Assistant Server is running!');
});

app.get('/test-ai', async (req, res) => {
  console.log('Test AI endpoint hit');
  try {
    const { getAIResponse } = require('./utils/aiService');
    const testResponse = await getAIResponse('Say "Hello World" in one word.');
    console.log('Test AI response obtained');
    res.json({ success: true, response: testResponse });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/test-db', async (req, res) => {
  try {
    const User = require('./models/User');
    const count = await User.countDocuments();
    res.json({ success: true, userCount: count });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/query', queryRoutes);
app.use('/api/weather', weatherRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err.stack);
  res.status(500).json({ message: 'Something went wrong on the server!' });
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Server is running on http://127.0.0.1:${PORT}`);
});
