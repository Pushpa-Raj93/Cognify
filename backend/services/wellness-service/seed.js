const mongoose = require('mongoose');
const dotenv = require('dotenv');
const StressEntry = require('./models/StressEntry');
const Recommendation = require('./models/Recommendation');

const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

const seedData = async () => {
    try {
        // NOTE: This seed script requires you to already have a user in the DB.
        // Get the first user from the Users collection
        const User = mongoose.model('User', new mongoose.Schema({
            name: String,
            email: String
        }));

        const user = await User.findOne({});
        if (!user) {
            console.error('No user found! Please register a user first via the Auth Service.');
            process.exit(1);
        }

        console.log(`Seeding data for user: ${user.name} (${user.email})`);

        await StressEntry.deleteMany({ user: user._id });
        await Recommendation.deleteMany({ user: user._id });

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
        console.log('Stress entries created');

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedData();
