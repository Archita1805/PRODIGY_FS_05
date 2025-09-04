const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Notification = require('../models/Notification');

router.get('/', auth, async (req,res)=>{
  const notes = await Notification.find({ toUser: req.userId }).populate('fromUser', 'name username avatar').sort('-createdAt');
  res.json(notes);
});

router.post('/:id/read', auth, async (req,res)=>{
  await Notification.findByIdAndUpdate(req.params.id, { read: true });
  res.json({ ok: true });
});

module.exports = router;
