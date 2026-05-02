const mongoose = require('mongoose');
const url = new mongoose.Schema({
  shortId: { type: String, required: true, unique: true },
  longUrl: { type: String, required: true },
  accessCount: { type: Number, default: 0 }
}, { timestamps: true });
module.exports = mongoose.model('Url', url);