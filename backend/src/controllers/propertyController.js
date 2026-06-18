const propertyService = require('../services/propertyService');
const asyncHandler = require('../utils/asyncHandler');

const listProperties = asyncHandler(async (req, res) => {
  const result = await propertyService.listProperties(req.query);
  res.status(200).json({ success: true, data: result });
});

const getProperty = asyncHandler(async (req, res) => {
  const property = await propertyService.getProperty(req.params.id);
  res.status(200).json({ success: true, data: { property } });
});

const getMyListings = asyncHandler(async (req, res) => {
  const properties = await propertyService.getMyListings(req.user.id, req.query);
  res.status(200).json({ success: true, data: { properties } });
});

const createProperty = asyncHandler(async (req, res) => {
  const property = await propertyService.createProperty(req.user.id, req.body);
  res.status(201).json({ success: true, data: { property } });
});

const updateProperty = asyncHandler(async (req, res) => {
  const property = await propertyService.updateProperty(req.user.id, req.params.id, req.body);
  res.status(200).json({ success: true, data: { property } });
});

const deleteProperty = asyncHandler(async (req, res) => {
  await propertyService.deleteProperty(req.user.id, req.params.id);
  res.status(200).json({ success: true, message: 'Property deleted successfully.' });
});

const dashboardStats = asyncHandler(async (req, res) => {
  const stats = await propertyService.getDashboardStats(req.user.id);
  res.status(200).json({ success: true, data: { stats } });
});

module.exports = {
  listProperties,
  getProperty,
  getMyListings,
  createProperty,
  updateProperty,
  deleteProperty,
  dashboardStats
};
