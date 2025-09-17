const express = require('express');
const app = express();
require('express-async-errors');
const cors = require('cors');
const morgan = require('morgan');

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const strategiesRouter = require('./routes/strategies');
app.use('/api/strategies', strategiesRouter);

// error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: err.message || 'Server error' });
});

module.exports = app;
