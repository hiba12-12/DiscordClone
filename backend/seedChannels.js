const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Channel = require('./models/Channel');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  console.log(' Connected to MongoDB');

  // Delete old channels
  await Channel.deleteMany({});

  // Create new channels
  const channels = [
    { name: 'General', description: 'The general channel' },
    { name: 'Development', description: 'Development discussions' },
    { name: 'Games', description: 'Games discussions' },
    { name: 'Random', description: 'Random conversations' }
  ];

  await Channel.insertMany(channels);
  console.log('Successfully created channels');
  process.exit();
}).catch(err => {
  console.error(' Error:', err);
  process.exit(1);
});