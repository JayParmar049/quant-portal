const mongoose = require('mongoose');

const StrategySchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  status: {
    type: String,
    enum: ['Active', 'Paused', 'Disabled'],
    default: 'Active'
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

// Virtual id field
StrategySchema.virtual('id').get(function() {
  return this._id.toHexString();
});
StrategySchema.set('toJSON', { virtuals: true });
StrategySchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Strategy', StrategySchema);
