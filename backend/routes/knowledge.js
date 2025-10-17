const express = require('express');
const { db } = require('../models');

const router = express.Router();

// Get all knowledge base entries
router.get('/', (req, res) => {
  const entries = db.knowledgeBase.getAllEntries();
  res.json(entries);
});

// Add new knowledge base entry
router.post('/', (req, res) => {
  const { question, answer } = req.body;
  
  if (!question || !answer) {
    return res.status(400).json({ error: 'Question and answer are required' });
  }
  
  db.knowledgeBase.addEntry(question, answer);
  res.json({ message: 'Knowledge base updated successfully' });
});

// Search knowledge base
router.get('/search', (req, res) => {
  const { q } = req.query;
  
  if (!q) {
    return res.status(400).json({ error: 'Search query is required' });
  }
  
  const answer = db.knowledgeBase.getAnswer(q);
  if (answer) {
    res.json({ found: true, answer });
  } else {
    res.json({ found: false, answer: null });
  }
});

module.exports = router;