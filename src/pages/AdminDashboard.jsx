import React, { useState } from 'react';
import { Typography, TextField, Button, Grid, Card, CardContent } from '@mui/material';
import { toast } from 'react-toastify';

export default function AdminDashboard({ users = [], addUser, removeUser, items = [], transactions = [] }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');

  const handleAddUser = () => {
    if (!name || !role) return toast.error('Name and role required');
    addUser(name, role);
    setName('');
    setRole('');
  };

  return (
    <div style={{ padding: '20px' }}>
      <Typography variant="h4" mb={2}>Admin Dashboard</Typography>

      {/* Add User */}
      <Card style={{ marginBottom: '20px' }}>
        <CardContent>
          <Typography variant="h6" mb={1}>Add New User</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={5}>
              <TextField label="Name" value={name} onChange={e=>setName(e.target.value)} fullWidth />
            </Grid>
            <Grid item xs={12} sm={5}>
              <TextField label="Role" value={role} onChange={e=>setRole(e.target.value)} fullWidth placeholder="Admin/Warehouse/Retailer" />
            </Grid>
            <Grid item xs={12} sm={2}>
              <Button variant="contained" color="primary" onClick={handleAddUser} fullWidth>Add</Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Typography variant="h6" mb={1}>Users</Typography>
      <table style={{ width:'100%', borderCollapse:'collapse', marginBottom:'20px' }}>
        <thead>
          <tr style={{ borderBottom:'1px solid gray' }}>
            <th>ID</th><th>Name</th><th>Role</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id} style={{ borderBottom:'1px solid #ccc' }}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.role}</td>
              <td>
                <Button variant="contained" color="error" size="small" onClick={()=>removeUser(u.id)}>Remove</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Products Table */}
      <Typography variant="h6" mb={1}>Products</Typography>
      <table style={{ width:'100%', borderCollapse:'collapse', marginBottom:'20px' }}>
        <thead>
          <tr style={{ borderBottom:'1px solid gray' }}>
            <th>ID</th><th>Name</th><th>Quantity</th><th>Category</th><th>Status</th><th>Holder</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id} style={{ borderBottom:'1px solid #ccc' }}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.quantity}</td>
              <td>{item.category}</td>
              <td>{item.status}</td>
              <td>{item.holder}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Transactions Table */}
      <Typography variant="h6" mb={2}>Transactions</Typography>
      <table style={{ width:'100%', borderCollapse:'collapse', marginBottom:'20px' }}>
        <thead>
          <tr style={{ borderBottom:'1px solid gray' }}>
            <th>ID</th><th>From</th><th>To</th><th>Status</th><th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(tx => (
            <tr key={tx.id} style={{ borderBottom:'1px solid #ccc' }}>
              <td>{tx.id}</td>
              <td>{tx.from}</td>
              <td>{tx.to}</td>
              <td>{tx.status}</td>
              <td>{new Date(tx.timestamp).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
