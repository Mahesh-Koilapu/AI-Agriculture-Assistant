const mongoose = require('mongoose');

const cropQuerySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  crop: { type: String, required: true },
  problemType: { type: String, required: true },
  description: { type: String, required: true },
  language: { type: String, default: 'English' },
  image: { type: String },
  aiResponse: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CropQuery', cropQuerySchema);
