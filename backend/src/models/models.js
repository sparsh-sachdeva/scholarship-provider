const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    bookmarks: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Scholarship'
    }],
    refreshToken: {
        type: String
    }
})

const scholarshipSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    provider: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    eligibility: {
        type: String,
        required: true
    },
    officialLink: {
        type: String,
        required: true
    },
    deadline: {
        type: Date,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Open', 'Close','Check Official Portal'],
        default: 'active'
    },
    amount: {
        type: String,
    },
    featured:{
        type: Boolean,
        default: false,
    }
}, { timestamps: true })

const user = mongoose.model('User', userSchema);
const scholarship = mongoose.model('Scholarship', scholarshipSchema);

module.exports = { user, scholarship };