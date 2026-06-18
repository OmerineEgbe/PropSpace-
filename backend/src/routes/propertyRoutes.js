const express = require('express');
const propertyController = require('../controllers/propertyController');
const { authenticate } = require('../middleware/authMiddleware');
const { validatePropertyPayload } = require('../validators/propertyValidator');

const router = express.Router();

router.get('/', propertyController.listProperties);
router.get('/my-listings', authenticate, propertyController.getMyListings);
router.get('/dashboard/stats', authenticate, propertyController.dashboardStats);
router.get('/:id', propertyController.getProperty);
router.post('/', authenticate, validatePropertyPayload, propertyController.createProperty);
router.put('/:id', authenticate, validatePropertyPayload, propertyController.updateProperty);
router.delete('/:id', authenticate, propertyController.deleteProperty);

module.exports = router;
