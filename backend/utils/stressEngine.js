const calculateStress = (data) => {
    let score = 0;
    let context = [];

    // 1. Sleep Analysis (Max 30 pts)
    if (data.sleepHours < 5) {
        score += 30;
        context.push("Severe Sleep Deprivation");
    } else if (data.sleepHours < 7) {
        score += 15;
        context.push("Mild Sleep Deficit");
    }

    // 2. Study Load (Max 20 pts)
    if (data.studyHours > 12) {
        score += 20;
        context.push("Extreme Study Load");
    } else if (data.studyHours > 8) {
        score += 10;
        context.push("High Study Load");
    }

    // 3. Workload (Max 20 pts)
    if (data.workload === 'high') {
        score += 20;
        context.push("High Assignment Workload");
    } else if (data.workload === 'medium') {
        score += 10;
    }

    // 4. Exam Proximity (Max 30 pts)
    if (data.examProximity <= 3) {
        score += 30;
        context.push("Immediate Exam Pressure");
    } else if (data.examProximity <= 7) {
        score += 15;
        context.push("Upcoming Exams");
    }

    // 5. Mood Impact (Adjustment)
    if (data.mood === 1) score += 10;
    if (data.mood === 2) score += 5;
    if (data.mood === 4) score -= 5;
    if (data.mood === 5) score -= 10;

    // Cap score 0-100
    score = Math.max(0, Math.min(100, score));

    let level = 'Low';
    if (score > 60) level = 'High';
    else if (score > 30) level = 'Moderate';

    return { score, level, context: context.join(', ') };
};

const generateRecommendations = (data, stressResult) => {
    const { score, level, context } = stressResult;
    const recommendations = [];

    const addRec = (title, desc, reason, cat) => {
        recommendations.push({ title, description: desc, reason, category: cat });
    };

    // Global High Stress Check
    if (level === 'High') {
        addRec("Immediate Decompression", "Stop studying for at least 30 minutes. Practice 4-7-8 breathing.", "Your stress level is critically high (Tier 3).", "Relaxation");
    }

    // Sleep
    if (data.sleepHours < 5) {
        addRec("Emergency Sleep Reset", "Drop non-essential tasks. You need a minimum of 7 hours sleep tonight for cognitive recovery.", "Severe sleep deprivation detected.", "Sleep");
    } else if (data.sleepHours < 7) {
        addRec("Sleep Hygiene Check", "Avoid screens 1 hour before bed. Keep your room cool.", "Mild sleep deficit.", "Sleep");
    }

    // Exams
    if (data.examProximity <= 3) {
        addRec("Spaced Repetition & Focus", "Use active recall rather than passive reading. Do 25m work / 5m break.", "Exams are within 3 days.", "Study");
    }

    // Study Load
    if (data.studyHours > 9) {
        addRec("Efficiency Over Volume", "You are past the point of diminishing returns. Two hours of focused work is better than 5 hours of distracted work.", "Excessive daily study hours.", "Study");
    }

    // Mood
    if (data.mood <= 2) {
        addRec("Mental Reset", "Step outside for 10 minutes. Physical movement clears cortisol.", "Low mood reported.", "Wellness");
    }

    // Motivation for Moderate
    if (level === 'Moderate' && data.examProximity > 7) {
        addRec("Balanced Routine", "You are doing okay, but watch the stress creep. Schedule one 'fun' activity today.", "Moderate stress levels detected.", "Wellness");
    }

    // Default if low
    if (level === 'Low' && recommendations.length === 0) {
        addRec("Maintain Momentum", "Your balance is excellent. Keep this routine!", "Low stress levels.", "General");
    }

    return recommendations;
};

module.exports = { calculateStress, generateRecommendations };
