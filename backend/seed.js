const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const StressEntry = require('./models/StressEntry');
const Recommendation = require('./models/Recommendation');
const bcrypt = require('bcryptjs');

const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

const seedData = async () => {
    try {
        await User.deleteMany({});
        await StressEntry.deleteMany({});
        await Recommendation.deleteMany({});

        // Create User
        const hashedPassword = await bcrypt.hash('password123', 12);
        const user = await User.create({
            name: 'Demo Student',
            email: 'demo@student.com',
            password: hashedPassword,
            role: 'student'
        });

        console.log('User created: demo@student.com / password123');

        // Create Entries (Simulate 14 days)
        const entries = [];
        for (let i = 14; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);

            // Logic: As exams get closer (i decreases), stress increases
            const isStressful = i < 5;

            const mood = isStressful ? 2 : 4;
            const studyHours = isStressful ? 11 : 6;
            const sleepHours = isStressful ? 5.5 : 7.5;
            const workload = isStressful ? 'high' : 'medium';
            const stressResult = isStressful ? { score: 75, level: 'High' } : { score: 35, level: 'Moderate' };

            entries.push({
                user: user._id,
                date: date,
                studyHours,
                sleepHours,
                workload,
                examProximity: i + 2,
                mood,
                stressScore: stressResult.score,
                stressLevel: stressResult.level,
                detectedContext: isStressful ? 'Exam Preparation' : 'Regular Study'
            });
        }

        await StressEntry.insertMany(entries);
        console.log('Entries created');

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedData();
