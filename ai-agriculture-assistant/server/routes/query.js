const express = require('express');
const auth = require('../middleware/authMiddleware');
const CropQuery = require('../models/CropQuery');
const { getAIResponse } = require('../utils/aiService');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const router = express.Router();

// Configure Multer for file storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = 'uploads/';
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath);
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|pdf/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only images and PDFs are allowed'));
  }
});

router.post('/ask', auth, upload.single('image'), async (req, res) => {
  try {
    console.log('Received ask request body:', req.body);
    console.log('Received file:', req.file);
    
    if (req.body === undefined || req.body === null || Object.keys(req.body).length === 0) {
      console.error('Body is missing or empty');
      return res.status(400).json({ message: 'Data missing in request. Please refresh and try again.' });
    }

    const { crop, problemType, description } = req.body;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    const query = new CropQuery({ 
      userId: req.user.id, 
      crop, 
      problemType, 
      description,
      image: imagePath
    });
    await query.save();
    console.log('Query saved to DB');

    let prompt;
    if (problemType === 'Crop Suggestion & Cost') {
      prompt = `You are an agriculture expert in India. A farmer is asking for crop suggestions and estimated costs. 
      Context: They are currently considering ${crop} or looking for alternatives. 
      User Request: ${description}. 
      Please provide:
      1. Best crops to grow right now in India based on the current season.
      2. Estimated cost of cultivation per acre for these crops (in INR).
      3. Expected market price and potential profit.
      4. Brief guidance on soil and water requirements.
      Structure your response with clear headings like "Recommended Crops", "Cost Estimation", and "Market Outlook".`;
    } else {
      prompt = `You are an agriculture expert in India. A farmer growing ${crop} is facing ${problemType}: ${description}. 
      Explain the issue in simple language, provide clear steps for diagnosis, and give safe, practical solutions suitable for Indian farms. 
      Structure your response with headings like "Problem Explanation", "Diagnosis Steps", and "Solutions".`;
    }
    
    console.log('Calling AI service with prompt:', prompt.substring(0, 100) + '...');
    const aiResponse = await getAIResponse(prompt);
    console.log('AI response received:', aiResponse.substring(0, 100) + '...');

    // Update the query with the AI response
    query.aiResponse = aiResponse;
    await query.save();
    console.log('Query updated with AI response');

    res.json({ response: aiResponse });
  } catch (error) {
    console.error('Error in /ask route:', error);
    res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
});

router.get('/history', auth, async (req, res) => {
  try {
    const queries = await CropQuery.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(queries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
