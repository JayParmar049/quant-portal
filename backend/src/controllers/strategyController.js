const Strategy = require('../models/Strategy');

/**
 * GET /api/strategies
 * query: page (1-based), status (optional)
 * page size default 10
 */
exports.list = async (req, res, next) => {
  try {
    const pageSize = 10;
    const page = Math.max(1, parseInt(req.query.page || '1', 10));
    const status = req.query.status;
    const filter = {};
    if (status) filter.status = status;

    const total = await Strategy.countDocuments(filter);
    const strategies = await Strategy.find(filter)
      .sort({ updated_at: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .lean()
      .exec();

    res.json({
      data: strategies,
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize)
    });
  } catch (err) {
    next(err);
  }
};

exports.get = async (req, res, next) => {
  try {
    const s = await Strategy.findById(req.params.id);
    if (!s) return res.status(404).json({ message: 'Not found' });
    res.json(s);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { name, description, status } = req.body;
    const s = await Strategy.create({ name, description, status });
    res.status(201).json(s);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const updates = (({ name, description, status }) => ({ name, description, status }))(req.body);
    const s = await Strategy.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!s) return res.status(404).json({ message: 'Not found' });
    res.json(s);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const s = await Strategy.findByIdAndDelete(req.params.id);
    if (!s) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};
