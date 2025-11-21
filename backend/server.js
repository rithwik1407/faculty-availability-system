// Main Express Server with Socket.IO for real-time updates
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const http = require('http');
const socketIO = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/faculty', require('./routes/faculty'));
app.use('/api/rooms', require('./routes/rooms'));
app.use('/api/timetable', require('./routes/timetable'));

// Socket.IO for Real-time updates
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  socket.on('request-availability-update', async () => {
    try {
      const Timetable = require('./models/Timetable');
      const Faculty = require('./models/Faculty');

      const now = new Date();
      const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const currentDay = dayNames[now.getDay()];
      const currentTime = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

      const busyFaculty = await Timetable.find({
        day: currentDay,
        startTime: { $lte: currentTime },
        endTime: { $gt: currentTime }
      }).distinct('facultyId');

      const availableFaculty = await Faculty.find({ _id: { $nin: busyFaculty } });

      socket.emit('availability-update', {
        currentTime,
        currentDay,
        totalFaculty: await Faculty.countDocuments(),
        availableCount: availableFaculty.length,
        availableFaculty
      });
    } catch (error) {
      socket.emit('error', { message: error.message });
    }
  });

  socket.on('timetable-updated', () => {
    io.emit('refresh-timetable');
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
