const mongoose = require('mongoose');

const RecommendationSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    entry: { type: mongoose.Schema.Types.ObjectId, ref: 'StressEntry' },
    date: { type: Date, default: Date.now },
    suggestions: [{
        title: String,
        description: String,
        reason: String,
        category: String
    }]
});

module.exports = mongoose.model('Recommendation', RecommendationSchema);
