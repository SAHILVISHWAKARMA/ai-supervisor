const express = require('express');
const agent = require('../agent');
const { db } = require('../models');

const router = express.Router();

// Handle incoming call
router.post('/', (req, res) => {
  const { customer_phone, question } = req.body;
  
  if (!question) {
    return res.status(400).json({ error: 'Question is required' });
  }

  try {
    const response = agent.handleIncomingCall(
      customer_phone || '+1-555-UNKNOWN', 
      question
    );
    res.json(response);
  } catch (error) {
    console.error('Error handling call:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Simulate call scenarios
router.post('/simulate', (req, res) => {
  const { scenario } = req.body;
  
  const scenarios = {
    known_question: {
      customer_phone: '+1-555-0001',
      question: 'What are your hours?'
    },
    unknown_question: {
      customer_phone: '+1-555-0002',
      question: 'Do you offer hair treatments for curly hair?'
    },
    emergency: {
      customer_phone: '+1-555-0003',
      question: 'My color came out wrong, can I come in today?'
    },
    location: {
      customer_phone: '+1-555-0004',
      question: 'Is there parking available at your location?'
    }
  };

  const scenarioData = scenarios[scenario] || scenarios.unknown_question;
  
  try {
    const response = agent.handleIncomingCall(
      scenarioData.customer_phone,
      scenarioData.question
    );
    res.json(response);
  } catch (error) {
    console.error('Error simulating call:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;