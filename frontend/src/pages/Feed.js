import React, { useEffect, useState, useContext } from 'react';
import API from '../api/api';
import CreatePostForm from '../components/CreatePostForm';
import PostCard from '../components/PostCard';
import { AuthContext } from '../context/AuthContext';

export default function Feed(){
  const [posts, setPosts] = useState([]);
  const { token } = useContext(AuthContext);

  const load = async () => {
    try {
      const res = await API.get('/api/posts', { headers: { Authorization: `Bearer ${token}` }});
      setPosts(res.data);
    } catch(e){ console.error(e); }
  };

  useEffect(()=>{ load(); }, [token]);

  return (
    <div style={{maxWidth:800, margin:'20px auto'}}>
      <CreatePostForm onPosted={load} />
      {posts.map(p => <PostCard key={p._id} post={p} onUpdate={load} />)}
    </div>
  );
}
