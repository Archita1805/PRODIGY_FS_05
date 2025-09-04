import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Navbar(){
  const { user, logout } = useContext(AuthContext);
  return (
    <div style={{padding:10, borderBottom:'1px solid #ddd'}}>
      <Link to="/">Feed</Link> | <Link to="/notifications">Notifications</Link> | <Link to="/profile">Profile</Link>
      <div style={{float:'right'}}>
        {user ? (<><small>{user.name}</small> <button onClick={logout}>Logout</button></>) : (<Link to="/login">Login</Link>)}
      </div>
    </div>
  );
}
