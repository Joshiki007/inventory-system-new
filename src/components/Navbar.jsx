import React from 'react';
import { AppBar, Toolbar, Typography, Chip, Avatar, Button, Box } from '@mui/material';

const roleColor = (role) => {
  switch (role) {
    case 'Admin': return 'secondary';
    case 'Manufacturer': return 'success';
    case 'Warehouse': return 'info';
    case 'Retailer': return 'warning';
    default: return 'default';
  }
};

export default function Navbar({ role, onLogout }) {
  const initials = role ? role[0] : 'U';
  return (
    <AppBar position="sticky" elevation={1} color="transparent" sx={{ backdropFilter: 'blur(8px)' }}>
      <Toolbar sx={{ display: 'flex', gap: 2 }}>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
          Decentralized Inventory
        </Typography>

        <Chip label={role} color={roleColor(role)} variant="filled" />
        <Avatar sx={{ bgcolor: 'primary.main' }}>{initials}</Avatar>
        <Box sx={{ ml: 1 }}>
          <Button variant="contained" onClick={onLogout}>Logout</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
