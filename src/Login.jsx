import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, MenuItem, Select, TextField, Card, CardContent, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import Inventory2Icon from '@mui/icons-material/Inventory2';

const ROLE_PASSWORDS = {
  Admin: 'Admin',
  Warehouse: 'Warehouse',
  Retailer: 'Retailer',
  Manufacturer: 'Manufacturer'
};

export default function Login({ setUserRole }) {
  const [role, setRole] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!role || !password) return setError('Select role and enter password');
    if (ROLE_PASSWORDS[role] === password) {
      setUserRole(role);
      navigate(`/${role.toLowerCase()}`);
    } else {
      setError('Incorrect password for selected role');
    }
  };

  return (
    <div 
      style={{
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        height:'100vh',
        background: 'linear-gradient(135deg, #FF6A00, #EE0979)',
        padding: '20px',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        whileHover={{ scale: 1.03 }}
      >
        <Card 
          sx={{ 
            padding: 5, 
            minWidth: 360, 
            borderRadius: 5, 
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)', 
            background: 'rgba(255,255,255,0.95)',
            position: 'relative',
            overflow: 'visible'
          }}
        >
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}
          >
            <Inventory2Icon sx={{ fontSize: 50, color: '#FF6A00' }} />
          </motion.div>

          <Typography 
            variant="h4" 
            align="center" 
            mb={3} 
            sx={{ 
              fontWeight: 'bold', 
              background: 'linear-gradient(to right, #FF6A00, #EE0979)', 
              WebkitBackgroundClip: 'text', 
              color: 'transparent',
            }}
          >
            Inventory Login
          </Typography>

          <Select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            displayEmpty
            fullWidth
            sx={{
              mb:2,
              borderRadius: 3,
              background: '#fff3f3',
              '& .MuiSelect-select': { padding: '12px 14px' },
              '&:hover': { background: '#ffe0e0' },
            }}
          >
            <MenuItem value="" disabled>Select Role</MenuItem>
            <MenuItem value="Admin">Admin</MenuItem>
            <MenuItem value="Manufacturer">Manufacturer</MenuItem>
            <MenuItem value="Warehouse">Warehouse</MenuItem>
            <MenuItem value="Retailer">Retailer</MenuItem>
          </Select>

          <TextField
            type="password"
            placeholder="Password (same as role)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            sx={{
              mb:2,
              borderRadius: 3,
              background: '#fff3f3',
              '& .MuiInputBase-input': { padding: '12px 14px' },
              '&:hover': { background: '#ffe0e0' },
            }}
          />

          <Button 
            variant="contained" 
            onClick={handleLogin} 
            fullWidth
            sx={{
              background: 'linear-gradient(135deg, #FF6A00, #EE0979)',
              padding: '12px 0',
              fontWeight: 'bold',
              fontSize: '16px',
              borderRadius: 3,
              transition: 'all 0.3s',
              '&:hover': {
                background: 'linear-gradient(135deg, #EE0979, #FF6A00)',
                transform: 'scale(1.05)',
              }
            }}
          >
            Login
          </Button>

          {error && (
            <Typography 
              color="error" 
              mt={2} 
              align="center" 
              sx={{ fontWeight: 'bold' }}
            >
              {error}
            </Typography>
          )}
        </Card>
      </motion.div>
    </div>
  );
}
