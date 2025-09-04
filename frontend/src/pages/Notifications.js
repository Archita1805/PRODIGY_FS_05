import React, { useContext, useEffect, useState } from 'react';
import API from '../api/api';
import { AuthContext } from '../context/AuthContext';

export default function Notifications(){
  const { token } = useContext(AuthContext);
  const [notes, setNotes] = useState([]);

  useEffect(()=>{
    const load = async () => {
      try { const res = await API.get('/api/notifications', { headers: { Authorization: `Bearer ${token}` }}); setNotes(res.data); }
      catch(e){ console.error(e); }
    };
    load();
  }, [token]);

  return (
    <div style={{maxWidth:800, margin:'20px auto', padding:10}}>
      <h3>Notifications</h3>
      {notes.map(n => <div key={n._id} style={{border:'1px solid #eee', padding:8, marginBottom:6}}>
        <div><strong>{n.fromUser?.name}</strong> - {n.type}</div>
        <div><small>{new Date(n.createdAt).toLocaleString()}</small></div>
      </div>)}
    </div>
  );
}
