// Main entry point for the server application using Express
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://localhost/quizBattle', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

// Import routes
const quizRoutes = require('./routes/quiz');
const userRoutes = require('./routes/user');

app.use('/api/quiz', quizRoutes);
app.use('/api/user', userRoutes);

io.on('connection', (socket) => {
    console.log('New client connected');
    
    socket.on('joinRoom', ({ room, user }) => {
        socket.join(room);
        io.to(room).emit('message', `${user} has joined the room`);
    });

    socket.on('sendMessage', ({ room, message }) => {
        io.to(room).emit('message', message);
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected');
    });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));