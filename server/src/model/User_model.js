const mongoose = require('mongoose');

const User_schema = new mongoose.Schema({
    username: {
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
        required: true,
    },
    role: {
        type: String,
        default:'user'
    }
});

module.exports = mongoose.model('User',User_schema);