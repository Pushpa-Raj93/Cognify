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
