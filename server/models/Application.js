import mongoose from 'mongoose';
import createLocalModel from '../config/localModel.js';

const ApplicationSchema = new mongoose.Schema({
    jobID: {
        type: String,
        required: true,
        ref: 'Job'
    },
    candidateID:{
        type: String,
        required: true,
        ref: 'User'
    },
    applicationStatus:{
        type: String,
        required: true,
    },
    applicationForm:[{ 
        question: { type: String}, 
        answer: { type: String} 
    }],
    candidateFeedback:[{ 
        question: { type: String}, 
        answer: { type: String} 
    }],
});

const Application = process.env.DB_MODE === 'local' || !process.env.MONGODB_URL
    ? createLocalModel('applications')
    : mongoose.model('Application', ApplicationSchema);

export default Application;
