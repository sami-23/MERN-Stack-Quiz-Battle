// Quiz Model
const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    question: String,
    options: [String],
    answer: String,
});

const quizSchema = new mongoose.Schema({
    category: String,
    questions: [questionSchema],
});

module.exports = mongoose.model('Quiz', quizSchema);