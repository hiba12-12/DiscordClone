const express = require('express');
const Channel = require('../models/Channel');

const router = express.Router();

// get all channels
router.get('/', async (req, res) => {
  try {
    const channels = await Channel.find().sort({ createdAt: 1 });
    res.json(channels);
  } catch (error) {
    res.status(500).json({ message: 'server error', error: error.message });
  }
});

// create new channel
router.post('/', async (req, res) => {
  try {
    const { name, description } = req.body;

    const channel = new Channel({ name, description });
    await channel.save();

    res.status(201).json(channel);
  } catch (error) {
    res.status(500).json({ message: 'server error', error: error.message });
  }
});

module.exports = router;