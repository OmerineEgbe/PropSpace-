const AppError = require('../errors/AppError');
const propertyRepository = require('../repositories/propertyRepository');

function normalizePropertyPayload(payload) {
  return {
    title: payload.title.trim(),
    description: payload.description.trim(),
    price: Number(payload.price),
    city: payload.city.trim(),
    country: payload.country.trim(),
    propertyType: payload.propertyType,
    imageUrls: payload.imageUrls.map((url) => String(url).trim())
  };
}

async function listProperties(query) {
  return propertyRepository.findAll(query);
}

async function getProperty(id) {
  const property = await propertyRepository.findById(id);
  if (!property) throw new AppError('Property not found.', 404);
  return property;
}

async function getMyListings(userId, query) {
  return propertyRepository.findByAuthor(userId, query);
}

async function createProperty(userId, payload) {
  return propertyRepository.createProperty({
    ...normalizePropertyPayload(payload),
    authorId: userId
  });
}

async function updateProperty(userId, propertyId, payload) {
  const property = await propertyRepository.findById(propertyId);
  if (!property) throw new AppError('Property not found.', 404);
  if (property.authorId._id.toString() !== userId) {
    throw new AppError('You can only update your own listings.', 403);
  }
  return propertyRepository.updateById(propertyId, normalizePropertyPayload(payload));
}

async function deleteProperty(userId, propertyId) {
  const property = await propertyRepository.findById(propertyId);
  if (!property) throw new AppError('Property not found.', 404);
  if (property.authorId._id.toString() !== userId) {
    throw new AppError('You can only delete your own listings.', 403);
  }
  await propertyRepository.deleteById(propertyId);
}

async function getDashboardStats(userId) {
  const total = await propertyRepository.countByAuthor(userId);
  return {
    totalListings: total,
    activeListings: total,
    propertiesSold: 0,
    recentActivities: total
  };
}

module.exports = {
  listProperties,
  getProperty,
  getMyListings,
  createProperty,
  updateProperty,
  deleteProperty,
  getDashboardStats
};
