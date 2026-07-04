const StressEntry = require('../models/StressEntry');
const Recommendation = require('../models/Recommendation');
const { calculateStress, generateRecommendations } = require('../utils/stressEngine');

exports.addEntry = async (req, res) => {
    try {
        const { studyHours, sleepHours, workload, examProximity, mood, note } = req.body;

        // Calculate Stress
        const stressResult = calculateStress({ studyHours, sleepHours, workload, examProximity, mood });

        const newEntry = await StressEntry.create({
            user: req.user.id,
            studyHours,
            sleepHours,
            workload,
            examProximity,
            mood,
            note,
            stressScore: stressResult.score,
            stressLevel: stressResult.level,
            detectedContext: stressResult.context
        });

        // Generate Recommendations
        const recs = generateRecommendations({ studyHours, sleepHours, workload, examProximity, mood }, stressResult);

        const newRec = await Recommendation.create({
            user: req.user.id,
            entry: newEntry._id,
            suggestions: recs
        });

        res.status(201).json({ entry: newEntry, recommendations: newRec });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error adding entry', error: error.message });
    }
};

exports.getHistory = async (req, res) => {
    try {
        const history = await StressEntry.find({ user: req.user.id }).sort({ date: -1 });
        res.status(200).json(history);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching history' });
    }
};

exports.getLatestRecommendation = async (req, res) => {
    try {
        const latestRec = await Recommendation.findOne({ user: req.user.id }).sort({ date: -1 });
        res.status(200).json(latestRec);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching recommendations' });
    }
};

exports.getDashboardStats = async (req, res) => {
    try {
        const userId = req.user.id;

        // Get last 30 entries for charts
        const entries = await StressEntry.find({ user: userId }).sort({ date: 1 }).limit(30);

        // Calculate averages (Last 7 entries)
        const recentEntries = entries.slice(-7);
        let avgStress = 0, avgSleep = 0, avgStudy = 0;

        if (recentEntries.length > 0) {
            avgStress = recentEntries.reduce((acc, curr) => acc + curr.stressScore, 0) / recentEntries.length;
            avgSleep = recentEntries.reduce((acc, curr) => acc + curr.sleepHours, 0) / recentEntries.length;
            avgStudy = recentEntries.reduce((acc, curr) => acc + curr.studyHours, 0) / recentEntries.length;
        }

        const latestEntry = entries[entries.length - 1] || null;

        res.status(200).json({
            chartData: entries,
            summary: {
                avgStress: Math.round(avgStress),
                avgSleep: avgSleep.toFixed(1),
                avgStudy: avgStudy.toFixed(1),
                latestStress: latestEntry ? latestEntry.stressScore : 0,
                latestLevel: latestEntry ? latestEntry.stressLevel : 'Unknown',
                examProximity: latestEntry ? latestEntry.examProximity : null
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching stats' });
    }
};
