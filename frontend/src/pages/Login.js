import React, { useState, useContext } from 'react';
import API from '../api/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      // FIX: api double na ho
      const res = await API.post('/auth/login', { email, password });

      // FIX: token localStorage me save karna
      localStorage.setItem("token", res.data.token);

      login(res.data.user, res.data.token);
      nav('/');
    } catch(e){ 
      alert('Login failed'); 
    }
  };

  return (
    <form onSubmit={submit} style={{maxWidth:400, margin:'20px auto'}}>
      <h3>Login</h3>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" /><br/>
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" /><br/>
      <button type="submit">Login</button>
      <p>
  Don’t have an account? <a href="/register">Register here</a>
</p>
    </form>
  );
}
