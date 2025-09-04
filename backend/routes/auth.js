const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// register
router.post('/register', async (req,res)=>{
  try {
    const { name, email, username, password } = req.body;
    const existing = await User.findOne({ $or: [{ email }, { username }] });
    if(existing) return res.status(400).json({ msg: 'User already exists' });
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, email, username, password: hashed });
    await user.save();
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'dev_secret');
    res.json({ token, user: { id: user._id, name: user.name, username: user.username, avatar: user.avatar }});
  } catch(err) { console.error(err); res.status(500).json({msg:'Server error'}); }
});

// login
router.post('/login', async (req,res)=>{
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if(!user) return res.status(400).json({msg:'Invalid credentials'});
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(400).json({msg:'Invalid credentials'});
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'dev_secret');
    res.json({ token, user: { id: user._id, name: user.name, username: user.username, avatar: user.avatar }});
  } catch(err){ console.error(err); res.status(500).json({msg:'Server error'}); }
});

module.exports = router;
