require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const MONGO = process.env.MONGO_URI || 'mongodb+srv://jayparmar2205_db_user:1qkmqsPntUHoxyNj@cluster0.arv5jma.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
const PORT = process.env.PORT || 5000;

// Connect to Mongo and then start server
mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Mongo connected');
    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
    });
  })
  .catch(err => {
    console.error('Failed to connect mongo', err);
    process.exit(1);
  });
