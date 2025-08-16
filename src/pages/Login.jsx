import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, MenuItem, Select, TextField } from '@mui/material';
import { ROLE_PASSWORDS } from '../utils/roles';

export default function Login({ setUserRole }) {
  const [role, setRole] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!role || !password) return;
    if (ROLE_PASSWORDS[role] === password) {
      setUserRole(role);
      navigate(`/${role.toLowerCase()}`);
    } else {
      setError('Incorrect password for selected role');
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>Login</h1>
      <Select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        displayEmpty
        style={{ marginBottom: '20px', width: '200px' }}
      >
        <MenuItem value="" disabled>Select Role</MenuItem>
        {Object.keys(ROLE_PASSWORDS).map(r => <MenuItem key={r} value={r}>{r}</MenuItem>)}
      </Select>
      <br />
      <TextField
        type="password"
        placeholder="Password (same as role)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ marginBottom: '20px', width: '200px' }}
      />
      <br />
      <Button variant="contained" onClick={handleLogin}>Login</Button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
