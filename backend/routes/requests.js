const express = require('express');
const agent = require('../agent');
const { db } = require('../models');

const router = express.Router();

// Get all help requests
router.get('/', (req, res) => {
  const { status } = req.query;
  let requests = db.getAllHelpRequests();
  
  if (status) {
    requests = requests.filter(req => req.status === status);
  }
  
  // Sort by creation date, newest first
  requests.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  
  res.json(requests.map(req => req.toJSON()));
});

// Get pending requests
router.get('/pending', (req, res) => {
  const pendingRequests = db.getPendingRequests();
  res.json(pendingRequests.map(req => req.toJSON()));
});

// Get specific request
router.get('/:id', (req, res) => {
  const request = db.getHelpRequest(req.params.id);
  if (!request) {
    return res.status(404).json({ error: 'Request not found' });
  }
  res.json(request.toJSON());
});

// Update request (supervisor response)
router.put('/:id', (req, res) => {
  const { answer, supervisor_notes } = req.body;
  
  if (!answer) {
    return res.status(400).json({ error: 'Answer is required' });
  }
  
  try {
    const updatedRequest = agent.handleSupervisorResponse(
      req.params.id, 
      answer, 
      supervisor_notes
    );
    res.json(updatedRequest.toJSON());
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

module.exports = router;