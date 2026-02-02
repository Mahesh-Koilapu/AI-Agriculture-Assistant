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

    const { crop, problemType, description, language } = req.body;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    const query = new CropQuery({ 
      userId: req.user.id, 
      crop, 
      problemType, 
      description,
      language: language || 'English',
      image: imagePath
    });
    await query.save();
    console.log('Query saved to DB');

    let prompt;
    const currentDate = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    const targetLanguage = language || 'English';

    if (problemType === 'Crop Suggestion') {
      prompt = `You are an expert Indian Agronomist and Market Analyst. 
      Today's Date: ${currentDate}.
      A farmer is asking for crop suggestions and estimated costs for their region in India.
      Context: They are currently considering ${crop} or looking for alternatives. 
      User Request: ${description}. 
      
      IMPORTANT: You MUST write your entire response in ${targetLanguage}.
      
      Please provide a HIGHLY SPECIFIC response for the current season (${currentDate}):
      1. Best 3 crops to grow right now in India.
      2. Detailed estimated cost of cultivation per acre (Seeds, Fertilizers, Labor, Irrigation) in INR.
      3. Expected yield per acre and current market price per quintal.
      4. Potential profit calculation per acre.
      5. Brief water and soil suitability guidance.
      
      Structure your response with clear headings in ${targetLanguage}: "Recommended Crops", "Cost Estimation", "Market Outlook", and "Expert Tips".
      Use bold text for numbers and crop names.`;
    } else {
      prompt = `You are an expert Indian Agronomist. 
      Today's Date: ${currentDate}.
      A farmer growing ${crop} is facing ${problemType}: ${description}. 
      
      IMPORTANT: You MUST write your entire response in ${targetLanguage}.
      
      Please provide:
      1. Clear explanation of the problem in simple terms.
      2. Step-by-step diagnosis (Visual, Soil, Pests).
      3. Immediate practical solutions (Organic and Safe Chemical).
      4. Prevention tips for the future.
      
      Structure your response with headings in ${targetLanguage}: "Problem Explanation", "Diagnosis Steps", "Solutions", and "Prevention".`;
    }
    
    console.log('Calling AI service with prompt:', prompt.substring(0, 100) + '...');
    const aiResponse = await getAIResponse(prompt, targetLanguage);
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
