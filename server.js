require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { WebSocketServer } = require('ws');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const server = http.createServer(app);

// ── WebSocket Server ──────────────────────────────────────
const wss = new WebSocketServer({ server });
const clients = new Map(); // userId -> Set of ws connections

wss.on('connection', (ws, req) => {
  ws.on('message', (data) => {
    try {
      const msg = JSON.parse(data);
      if (msg.type === 'AUTH' && msg.userId) {
        if (!clients.has(msg.userId)) clients.set(msg.userId, new Set());
        clients.get(msg.userId).add(ws);
        ws.userId = msg.userId;
        ws.send(JSON.stringify({ type: 'AUTH_OK' }));
      }
    } catch (e) {}
  });

  ws.on('close', () => {
    if (ws.userId && clients.has(ws.userId)) {
      clients.get(ws.userId).delete(ws);
    }
  });
});

// Broadcast task update to all connections for a user
const broadcast = (userId, payload) => {
  const id = userId.toString();
  if (clients.has(id)) {
    clients.get(id).forEach(ws => {
      if (ws.readyState === 1) ws.send(JSON.stringify(payload));
    });
  }
};

app.set('broadcast', broadcast);

// ── Middleware ────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Routes ────────────────────────────────────────────────
app.use('/api/auth', require('./routes/auth'));
app.use('/api/tasks', require('./routes/tasks'));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date() }));

// Serve frontend for all other routes (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Database & Start ──────────────────────────────────────
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/taskflow';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    server.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
    console.log('💡 Make sure MongoDB is running: mongod');
    process.exit(1);
  });

module.exports = { app, broadcast };
