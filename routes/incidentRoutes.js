const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  createIncident,
  getIncidents,
  getIncidentById,
  updateIncident,
  deleteIncident
} = require('../controllers/incidentController');

router.route('/')
  .post(protect, createIncident)
  .get(protect, getIncidents);

router.route('/:id')
  .get(protect, getIncidentById)
  .put(protect, updateIncident)
  .delete(protect, deleteIncident);

module.exports = router;
