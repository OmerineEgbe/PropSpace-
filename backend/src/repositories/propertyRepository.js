const Property = require('../models/Property');

function buildPublicFilter(query) {
  const filter = {};
  if (query.city) filter.city = new RegExp(`^${escapeRegex(query.city)}`, 'i');
  if (query.propertyType) filter.propertyType = query.propertyType;
  if (query.minPrice || query.maxPrice) {
    filter.price = {};
    if (query.minPrice) filter.price.$gte = Number(query.minPrice);
    if (query.maxPrice) filter.price.$lte = Number(query.maxPrice);
  }
  if (query.search) filter.$text = { $search: query.search };
  return filter;
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function findAll(query = {}) {
  const page = Math.max(Number(query.page || 1), 1);
  const limit = Math.min(Math.max(Number(query.limit || 9), 1), 50);
  const skip = (page - 1) * limit;
  const filter = buildPublicFilter(query);

  const [items, total] = await Promise.all([
    Property.find(filter)
      .populate('authorId', 'username email phoneNumber avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Property.countDocuments(filter)
  ]);

  return {
    items,
    total,
    page,
    pages: Math.ceil(total / limit) || 1,
    limit
  };
}

function findById(id) {
  return Property.findById(id).populate('authorId', 'username email phoneNumber avatar');
}

function findByAuthor(authorId, query = {}) {
  const filter = { authorId };
  if (query.search) {
    filter.$or = [
      { title: new RegExp(escapeRegex(query.search), 'i') },
      { city: new RegExp(escapeRegex(query.search), 'i') },
      { country: new RegExp(escapeRegex(query.search), 'i') }
    ];
  }
  if (query.propertyType) filter.propertyType = query.propertyType;
  return Property.find(filter).sort({ createdAt: -1 });
}

function createProperty(data) {
  return Property.create(data);
}

function updateById(id, data) {
  return Property.findByIdAndUpdate(id, data, { new: true, runValidators: true });
}

function deleteById(id) {
  return Property.findByIdAndDelete(id);
}

function countByAuthor(authorId) {
  return Property.countDocuments({ authorId });
}

module.exports = {
  findAll,
  findById,
  findByAuthor,
  createProperty,
  updateById,
  deleteById,
  countByAuthor
};
