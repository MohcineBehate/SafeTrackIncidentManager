const Incident = require('../models/Incident');

// @desc    Create new incident
// @route   POST /api/incidents
// @access  Private
const createIncident = async (req, res, next) => {
  try {
    const { title, description, priority, assignedTo, tags } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    const incident = await Incident.create({
      title,
      description,
      priority: priority || 'medium',
      reportedBy: req.user._id,
      assignedTo: assignedTo || null,
      tags: tags || []
    });

    return res.status(201).json({
      message: 'Incident created successfully',
      incident
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all incidents
// @route   GET /api/incidents
// @access  Private
const getIncidents = async (req, res, next) => {
  try {
    const incidents = await Incident.find()
      .populate('reportedBy', 'fullName email')
      .populate('assignedTo', 'fullName email')
      .sort({ createdAt: -1 });

    return res.json({ incidents });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single incident
// @route   GET /api/incidents/:id
// @access  Private
const getIncidentById = async (req, res, next) => {
  try {
    const incident = await Incident.findById(req.params.id)
      .populate('reportedBy', 'fullName email')
      .populate('assignedTo', 'fullName email');

    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    return res.json({ incident });
  } catch (error) {
    next(error);
  }
};

// @desc    Update incident
// @route   PUT /api/incidents/:id
// @access  Private
const updateIncident = async (req, res, next) => {
  try {
    const { title, description, status, priority, assignedTo, tags } = req.body;

    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    incident.title = title || incident.title;
    incident.description = description || incident.description;
    incident.status = status || incident.status;
    incident.priority = priority || incident.priority;
    incident.assignedTo = assignedTo || incident.assignedTo;
    incident.tags = tags || incident.tags;

    const updatedIncident = await incident.save();

    return res.json({
      message: 'Incident updated successfully',
      incident: updatedIncident
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete incident
// @route   DELETE /api/incidents/:id
// @access  Private
const deleteIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    await incident.deleteOne();

    return res.json({ message: 'Incident deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createIncident,
  getIncidents,
  getIncidentById,
  updateIncident,
  deleteIncident
};
