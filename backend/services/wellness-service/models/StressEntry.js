const mongoose = require('mongoose');

const StressEntrySchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, default: Date.now },
    studyHours: { type: Number, required: true },
    sleepHours: { type: Number, required: true },
    workload: { type: String, enum: ['low', 'medium', 'high'], required: true },
    examProximity: { type: Number, required: true }, // days until next exam
    mood: { type: Number, min: 1, max: 5, required: true },
    note: { type: String },

    // Calculated fields
    stressScore: { type: Number },
    stressLevel: { type: String, enum: ['Low', 'Moderate', 'High'] },
    detectedContext: { type: String } // e.g., "Exam Period", "Sleep Deprivation"
});

module.exports = mongoose.model('StressEntry', StressEntrySchema);
