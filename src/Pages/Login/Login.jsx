import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [err,setErr] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!email || !password){ setErr('Enter email and password'); return; }
    // mock auth: accept any credentials
    const user = { email };
    localStorage.setItem('user', JSON.stringify(user));
    navigate('/');
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      {err && <div className="mb-2 text-red-600">{err}</div>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="p-2 border rounded" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="p-2 border rounded" />
        <button className="bg-black text-white px-4 py-2 rounded">Login</button>
      </form>
    </div>
  )
}

export default Login;