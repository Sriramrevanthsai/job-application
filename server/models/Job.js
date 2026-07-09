import mongoose from 'mongoose';
import createLocalModel from '../config/localModel.js';

const JobSchema = new mongoose.Schema({
    jobID: {
        type: String,
        required: true
    },
    jobTitle: {
        type: String,
        required: true
    },
    employmentType: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    salary: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    applicationForm:{ 
        question: [{ type: String}], 
        answer: [{ type: String}] 
    },
    applicants: [{
        applicant : {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        status: {
            type: String,
            enum: ['active', 'inactive', 'shortlist', 'rejected'],
            default: 'active'
        }
    }]
});

const Job = process.env.DB_MODE === 'local' || !process.env.MONGODB_URL
    ? createLocalModel('jobs')
    : mongoose.model('Job', JobSchema);

export default Job;
