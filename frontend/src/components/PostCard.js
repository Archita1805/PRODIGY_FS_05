import React, { useContext, useState } from 'react';
import API from '../api/api';
import { AuthContext } from '../context/AuthContext';

export default function PostCard({ post, onUpdate }){
  const { token, user } = useContext(AuthContext);
  const [likes, setLikes] = useState(post.likes ? post.likes.length : 0);
  const [liked, setLiked] = useState(post.likes && user && post.likes.includes(user.id));

  const toggleLike = async () => {
    try {
      const res = await API.post(`/api/posts/${post._id}/like`, {}, { headers: { Authorization: `Bearer ${token}` }});
      setLiked(res.data.liked);
      setLikes(res.data.likesCount);
      if(onUpdate) onUpdate();
    } catch(e){ console.error(e); }
  };

  return (
    <div style={{border:'1px solid #eee', padding:10, marginBottom:8}}>
      <div><strong>{post.author?.name || 'Unknown'}</strong> <small>@{post.author?.username}</small></div>
      <div style={{marginTop:6}}>{post.text}</div>
      {post.media && post.media.map(m => <div key={m}><img src={m} alt="" style={{maxWidth:300}} /></div>)}
      <div style={{marginTop:8}}>
        <button onClick={toggleLike}>{liked ? 'Unlike' : 'Like'} ({likes})</button>
      </div>
    </div>
  );
}
