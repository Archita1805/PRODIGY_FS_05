const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');
const Notification = require('../models/Notification');

// get profile
router.get('/:id', auth, async (req,res)=>{
  const user = await User.findById(req.params.id).select('-password').populate('followers following', 'name username avatar');
  if(!user) return res.status(404).json({msg:'Not found'});
  res.json(user);
});

// follow/unfollow
router.post('/:id/follow', auth, async (req,res)=>{
  const other = await User.findById(req.params.id);
  const me = await User.findById(req.userId);
  if(!other) return res.status(404).json({msg:'User not found'});
  const already = other.followers.includes(req.userId);
  if(already){
    other.followers.pull(req.userId);
    me.following.pull(other._id);
    await other.save(); await me.save();
    return res.json({ following: false });
  }
  other.followers.push(req.userId);
  me.following.push(other._id);
  await other.save(); await me.save();
  await Notification.create({ toUser: other._id, fromUser: me._id, type: 'follow' });
  req.app.get('io').to(other._id.toString()).emit('notification', { type:'follow', from: me._id });
  res.json({ following: true });
});

module.exports = router;
