const express = require('express');
const Message = require('../models/Message');

const router = express.Router();

// get messages for a channel
router.get('/:channelId', async (req, res) => {
  try {
    const messages = await Message.find({ channelId: req.params.channelId })
      .sort({ timestamp: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'server error', error: error.message });
  }
});

// save new message
router.post('/', async (req, res) => {
  try {
    const { channelId, userId, username, text } = req.body;

    const message = new Message({
      channelId,
      userId,
      username,
      text,
      timestamp: new Date()
    });

    await message.save();
    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: 'server error', error: error.message });
  }
});

// Delete a message 
router.delete('/:messageId', async (req, res) => {
  try {
    const { messageId } = req.params;
    const { userId } = req.body;

    // Search for the message
    const message = await Message.findById(messageId);
    
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    // Verify that the user is the one who sent the message
    if (message.userId.toString() !== userId) {
      return res.status(403).json({ message: 'You are not the owner of this message' });
    }

    // Delete the message
    await Message.findByIdAndDelete(messageId);
    
    res.json({ message: 'Message deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;