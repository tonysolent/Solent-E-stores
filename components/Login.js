import React, { useState } from 'react';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [userRole, setUserRole] = useState('user');

  const handleLogin = () => {
    if ((userRole === 'user' && username === 'user' && password === 'user') || (userRole === 'admin' && username === 'admin' && password === 'admin')) {
      onLogin({ username, isAdmin: userRole === 'admin', balance: 50000 });
    } else {
      onLogin(null);
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <label>
        Username:
        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
      </label>
      <br />
      <label>
        Password:
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <br />
      <label>
        Role:
        <select value={userRole} onChange={(e) => setUserRole(e.target.value)}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </label>
      <br />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
