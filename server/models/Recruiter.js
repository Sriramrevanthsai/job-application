import mongoose from 'mongoose';
import createLocalModel from '../config/localModel.js';

const RecruiterSchema = new mongoose.Schema({
    jobID: {
        type: String,
        required: true
    },
    recruiterID: {
        type: String,
        required: true
    },
    feedbackForm:[{ 
        type: String
    }]
});

const Recruiter = process.env.DB_MODE === 'local' || !process.env.MONGODB_URL
    ? createLocalModel('recruiters')
    : mongoose.model('Recruiter', RecruiterSchema);

export default Recruiter;
