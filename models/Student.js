const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    firstname: String,
    lastname: String,
    course: String,
    year_level: Number,
    section: String,
    gender: String
});

module.exports = mongoose.model('Student', studentSchema);