import React, { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");   // 👈 add
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", { username, email, password });  // 👈 send username too
      localStorage.setItem("token", res.data.token);
      nav("/login");
    } catch (e) {
      alert("Registration failed");
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 400, margin: "20px auto" }}>
      <h3>Register</h3>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="username"
      /><br/>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="email"
      /><br/>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="password"
      /><br/>
      <button type="submit">Register</button>
    </form>
  );
}
