const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const http = require('http');
const socketIo = require('socket.io');

// Libraries calling
dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Routes calling
const authRoutes = require('./routes/auth');
const channelRoutes = require('./routes/channels');
const messageRoutes = require('./routes/messages');

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log(' Connected to MongoDB'))
.catch(err => console.log(' Error connecting to MongoDB:', err));

// Routes using
app.use('/api/auth', authRoutes);
app.use('/api/channels', channelRoutes);
app.use('/api/messages', messageRoutes);

// Test server
app.get('/', (req, res) => {
  res.send('🎮 Discord Clone Server Running!');
});

// Socket.io for real-time messages
io.on('connection', (socket) => {
  console.log(' New user connected:', socket.id);

  // Receive message
  socket.on('sendMessage', async (message) => {
    try {
      const Message = require('./models/Message');
      
      // Save to Database
      const newMessage = new Message(message);
      await newMessage.save();

      // Emit to all clients
      io.emit('receiveMessage', newMessage);
    } catch (error) {
      console.error(' Error saving message:', error);
    }
  });

  // Receive delete message event
  socket.on('messageDeleted', (messageId) => {
    io.emit('deleteMessage', messageId);
  });

  socket.on('disconnect', () => {
    console.log(' New user disconnected:', socket.id);
  });
});

// Run the Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});