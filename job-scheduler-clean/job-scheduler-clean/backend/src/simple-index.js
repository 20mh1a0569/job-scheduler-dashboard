const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3005;

// Simple in-memory storage with file backup
let jobs = [];
let nextId = 1;
const dataFile = path.join(__dirname, '../../data.json');

// Load existing data
try {
  if (fs.existsSync(dataFile)) {
    const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    jobs = data.jobs || [];
    nextId = data.nextId || 1;
    console.log(`Loaded ${jobs.length} jobs from data file`);
  } else {
    // Add sample data if no data file exists
    jobs = [
      {
        id: 1,
        taskName: 'load files',
        payload: { type: 'system' },
        priority: 'MEDIUM',
        status: 'COMPLETED',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    nextId = 2;
    saveData();
    console.log('Created sample data with 1 job');
  }
} catch (error) {
  console.log('Starting with empty data');
}

// Save data to file
function saveData() {
  try {
    fs.writeFileSync(dataFile, JSON.stringify({ jobs, nextId }, null, 2));
  } catch (error) {
    console.error('Error saving data:', error);
  }
}

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002'],
  credentials: true
}));
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
});

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Job Scheduler API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      jobs: '/api/jobs',
      stats: '/api/jobs/stats'
    }
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', time: new Date().toISOString() });
});

// Get all jobs
app.get('/api/jobs', (req, res) => {
  const { status, priority, page = 1, limit = 10 } = req.query;
  let filtered = [...jobs];

  if (status) filtered = filtered.filter(job => job.status === status);
  if (priority) filtered = filtered.filter(job => job.priority === priority);

  // Simple pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedJobs = filtered.slice(startIndex, endIndex);

  res.json({
    success: true,
    data: {
      jobs: paginatedJobs,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit)
      }
    }
  });
});

// Get job stats (must come before /api/jobs/:id route)
app.get('/api/jobs/stats', (req, res) => {
  console.log('=== STATS ENDPOINT HIT ===');
  
  const stats = {
    total: jobs.length,
    pending: jobs.filter(j => j.status === 'PENDING').length,
    running: jobs.filter(j => j.status === 'RUNNING').length,
    completed: jobs.filter(j => j.status === 'COMPLETED').length,
    failed: jobs.filter(j => j.status === 'FAILED').length
  };
  
  console.log('Stats calculated:', stats);
  
  res.json({ success: true, data: stats });
});

// Get job by ID
app.get('/api/jobs/:id', (req, res) => {
  const job = jobs.find(j => j.id === parseInt(req.params.id));
  if (!job) {
    return res.status(404).json({ success: false, error: 'Job not found' });
  }
  res.json({ success: true, data: job });
});

// Create new job
app.post('/api/jobs', (req, res) => {
  const { taskName, payload, priority = 'MEDIUM' } = req.body;
  
  if (!taskName) {
    return res.status(400).json({ success: false, error: 'taskName is required' });
  }

  const job = {
    id: nextId++,
    taskName,
    payload: payload || {},
    priority,
    status: 'PENDING',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  jobs.push(job);
  saveData();
  
  console.log(`Job created: ${job.id} - ${job.taskName}`);
  res.status(201).json({ success: true, data: job });
});

// Run a job
app.post('/api/jobs/:id/run', (req, res) => {
  const jobId = parseInt(req.params.id);
  console.log(`POST /api/jobs/${jobId}/run - ${new Date().toISOString()}`);
  const job = jobs.find(j => j.id === jobId);
  
  if (!job) {
    console.log(`Job ${jobId} not found`);
    return res.status(404).json({ success: false, error: 'Job not found' });
  }

  if (job.status !== 'PENDING') {
    console.log(`Cannot run job ${jobId} with status: ${job.status}`);
    return res.status(400).json({ success: false, error: `Cannot run job with status: ${job.status}` });
  }

  // Update to RUNNING
  job.status = 'RUNNING';
  job.updatedAt = new Date().toISOString();
  saveData();

  // Simulate job processing in background
  setTimeout(() => {
    job.status = 'COMPLETED';
    job.completedAt = new Date().toISOString();
    job.updatedAt = new Date().toISOString();
    saveData();
    console.log(`Job ${jobId} completed`);
  }, 3000);

  res.json({ success: true, message: 'Job started', jobId });
});

// Delete job
app.delete('/api/jobs/:id', (req, res) => {
  const jobId = parseInt(req.params.id);
  const index = jobs.findIndex(j => j.id === jobId);
  
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Job not found' });
  }

  jobs.splice(index, 1);
  saveData();
  res.json({ success: true, message: 'Job deleted' });
});



// Start server
app.listen(PORT, () => {
  console.log(`🚀 Simple server running on port ${PORT}`);
});