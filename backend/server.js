require('dotenv').config();
const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// connect to DB
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/mern-social';
mongoose.connect(MONGO).then(()=>console.log('MongoDB connected')).catch(err=>console.error(err));

// routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/posts', require('./routes/posts'));
app.use('/api/notifications', require('./routes/notifications'));

const server = http.createServer(app);
const { Server } = require('socket.io');
const io = new Server(server, { cors: { origin: '*' }});
app.set('io', io);

io.on('connection', socket => {
  console.log('socket connected', socket.id);
  socket.on('setup', (userId) => { socket.join(userId); });
  socket.on('disconnect', () => {});
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, ()=>console.log('Server running on',PORT));
