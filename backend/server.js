const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { initializeSampleData } = require('./models');
const callRoutes = require('./routes/calls');
const requestRoutes = require('./routes/requests');
const knowledgeRoutes = require('./routes/knowledge');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Routes
app.use('/api/call', callRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/knowledge', knowledgeRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'AI Supervisor API is running' });
});

// Initialize sample data
initializeSampleData();

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 API available at http://localhost:${PORT}/api`);
});