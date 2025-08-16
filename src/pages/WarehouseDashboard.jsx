import React from 'react';
import { Typography, Button, Grid, Card, CardContent } from '@mui/material';
import Analytics from './Analytics';

export default function WarehouseDashboard({ items, transactions, receiveItem, shipItem }) {
  const warehouseItems = items.filter(i => i.holder === 'Warehouse');

  const lowStockCount = warehouseItems.filter(i => i.quantity > 0 && i.quantity <= 5).length;
  const outOfStockCount = warehouseItems.filter(i => i.quantity === 0).length;

  return (
    <div style={{ padding:'20px' }}>
      <Typography variant="h4" mb={2}>Warehouse Dashboard</Typography>

      {/* Stock Summary */}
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

      {/* Warehouse Products Table */}
      <Typography variant="h6" mb={1}>Warehouse Products</Typography>
      <table style={{ width:'100%', borderCollapse:'collapse', marginBottom:'20px' }}>
        <thead>
          <tr style={{ borderBottom:'1px solid gray' }}>
            <th>ID</th><th>Name</th><th>Quantity</th><th>Category</th><th>Status</th><th>Holder</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {warehouseItems.map(item=>(
            <tr key={item.id} style={{ borderBottom:'1px solid #ccc' }}>
              <td>{item.id}</td><td>{item.name}</td><td>{item.quantity}</td>
              <td>{item.category}</td><td>{item.status}</td><td>{item.holder}</td>
              <td>
                <Button
                  variant="contained"
                  size="small"
                  color="success"
                  onClick={()=>receiveItem(item.id)}
                  disabled={item.status === 'Received'}
                >
                  Receive
                </Button>
                <Button
                  variant="contained"
                  size="small"
                  color="primary"
                  style={{marginLeft:5}}
                  onClick={()=>shipItem(item.id)}
                  disabled={item.quantity <= 0}
                >
                  Ship to Retailer
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Transactions Table */}
      <Typography variant="h6" mb={1}>Transactions</Typography>
      <table style={{ width:'100%', borderCollapse:'collapse', marginBottom:'20px' }}>
        <thead>
          <tr style={{ borderBottom:'1px solid gray' }}>
            <th>ID</th><th>From</th><th>To</th><th>Status</th><th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(tx => (
            <tr key={tx.id} style={{ borderBottom:'1px solid #ccc' }}>
              <td>{tx.id}</td><td>{tx.from}</td>
              <td>{tx.to}</td><td>{tx.status}</td>
              <td>{new Date(tx.timestamp).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Analytics Charts */}
      <Analytics items={warehouseItems} activity={transactions} />
    </div>
  );
}
