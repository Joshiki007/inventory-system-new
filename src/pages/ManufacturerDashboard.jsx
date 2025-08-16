import React, { useState, useMemo } from 'react';
import { Typography, TextField, Button, Grid, Card, CardContent } from '@mui/material';
import { toast } from 'react-toastify';

export default function ManufacturerDashboard({ items, addItem, shipItem }) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [category, setCategory] = useState('');

  // --- Low / Out of Stock ---
  const manufacturerItems = items.filter(i => i.holder === 'Manufacturer');
  const lowStockCount = manufacturerItems.filter(i => i.quantity > 0 && i.quantity <= 5).length;
  const outOfStockCount = manufacturerItems.filter(i => i.quantity === 0).length;

  // Add new product
  const handleAdd = () => {
    if (!name) return toast.error('Product name required');
    addItem({ name, quantity, category });
    toast.success('Product added');
    setName(''); setQuantity(''); setCategory('');
  };

  return (
    <div style={{ padding:'20px' }}>
      <Typography variant="h4" mb={2}>Manufacturer Dashboard</Typography>

      {/* Stock Summary Cards */}
      <Grid container spacing={2} mb={2}>
        <Grid item xs={12} sm={6}>
          <Card><CardContent>
            <Typography>Low Stock Items</Typography>
            <Typography variant="h5" color="orange">{lowStockCount}</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Card><CardContent>
            <Typography>Out of Stock Items</Typography>
            <Typography variant="h5" color="red">{outOfStockCount}</Typography>
          </CardContent></Card>
        </Grid>
      </Grid>

      {/* Add Product Form */}
      <Card style={{ marginBottom: '20px' }}>
        <CardContent>
          <Typography variant="h6" mb={1}>Add New Product</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <TextField label="Product Name" value={name} onChange={e=>setName(e.target.value)} fullWidth />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField label="Quantity" type="number" value={quantity} onChange={e=>setQuantity(e.target.value)} fullWidth />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField label="Category" value={category} onChange={e=>setCategory(e.target.value)} fullWidth />
            </Grid>
            <Grid item xs={12} sm={2}>
              <Button variant="contained" color="primary" onClick={handleAdd} fullWidth>Add</Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Product List */}
      <Typography variant="h6" mb={1}>Your Products</Typography>
      <table style={{ width:'100%', borderCollapse:'collapse' }}>
        <thead>
          <tr style={{ borderBottom:'1px solid gray' }}>
            <th>ID</th><th>Name</th><th>Qty</th><th>Category</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {manufacturerItems.map(item=>(
            <tr key={item.id} style={{ borderBottom:'1px solid #ccc' }}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.quantity}</td>
              <td>{item.category}</td>
              <td>{item.status}</td>
              <td>
                <Button variant="contained" size="small" onClick={()=>shipItem(item.id)} disabled={item.quantity<=0}>
                  Ship
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
