const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Post = require('../models/Post');
const Notification = require('../models/Notification');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

// create post
router.post('/', auth, upload.single('media'), async (req,res)=>{
  const { text, tags } = req.body;
  const mediaUrls = [];
  if(req.file){
    const url = req.protocol + '://' + req.get('host') + '/uploads/' + req.file.filename;
    mediaUrls.push(url);
  }
  const tagsArr = tags ? (Array.isArray(tags) ? tags : tags.split(',').map(t=>t.trim())) : [];
  const post = await Post.create({ author: req.userId, text, media: mediaUrls, tags: tagsArr });
  res.json(post);
});

// like/unlike
router.post('/:id/like', auth, async (req,res)=>{
  const post = await Post.findById(req.params.id);
  if(!post) return res.status(404).send('Not found');
  const idx = post.likes.findIndex(x => x.toString() === req.userId);
  let liked = false;
  if(idx === -1) {
    post.likes.push(req.userId);
    liked = true;
    if(post.author.toString() !== req.userId){
      await Notification.create({ toUser: post.author, fromUser: req.userId, type: 'like', post: post._id });
      req.app.get('io').to(post.author.toString()).emit('notification', { type:'like', postId: post._id, from: req.userId });
    }
  } else {
    post.likes.splice(idx,1);
  }
  await post.save();
  res.json({ liked, likesCount: post.likes.length });
});

// comment
router.post('/:id/comment', auth, async (req,res)=>{
  const { text } = req.body;
  const post = await Post.findById(req.params.id);
  if(!post) return res.status(404).send('Not found');
  post.comments.push({ user: req.userId, text });
  await post.save();
  if(post.author.toString() !== req.userId){
    await Notification.create({ toUser: post.author, fromUser: req.userId, type:'comment', post: post._id });
    req.app.get('io').to(post.author.toString()).emit('notification', { type:'comment', postId: post._id, from: req.userId });
  }
  res.json(post);
});

// get feed (simple)
router.get('/', auth, async (req,res)=>{
  const posts = await Post.find().populate('author', 'name username avatar').sort('-createdAt').limit(50);
  res.json(posts);
});

// trending
router.get('/trending', async (req,res)=>{
  const posts = await Post.aggregate([
    { $addFields: { score: { $add: [ { $size: "$likes" }, { $size: "$comments" } ] } } },
    { $sort: { score: -1, createdAt: -1 } },
    { $limit: 20 }
  ]);
  res.json(posts);
});
// Get all posts
router.get("/", auth, async (req, res) => {
  try {
    const posts = await Post.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});
module.exports = router;
