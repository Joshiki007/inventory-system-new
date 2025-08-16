// src/pages/RetailerDashboard.jsx
import React from 'react';
import { Typography, Button } from '@mui/material';

export default function RetailerDashboard({ items, transactions, confirmReceipt, simulateSale }) {
  return (
    <div style={{ padding:'20px' }}>
      <Typography variant="h4" mb={2}>Retailer Dashboard</Typography>

      {/* Incoming shipments */}
      <Typography variant="h6" mb={1}>Incoming Shipments</Typography>
      <table style={{ width:'100%', borderCollapse:'collapse', marginBottom:'20px' }}>
        <thead>
          <tr style={{ borderBottom:'1px solid gray' }}>
            <th>Tx ID</th><th>Product</th><th>From</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.filter(t=>t.to==='Retailer' && t.status==='Shipped').map(tx => (
            <tr key={tx.id} style={{ borderBottom:'1px solid #ccc' }}>
              <td>{tx.id}</td>
              <td>{items.find(i=>i.id===tx.productId)?.name || 'Unknown'}</td>
              <td>{tx.from}</td>
              <td>{tx.status}</td>
              <td>
                <Button variant="contained" size="small" onClick={()=>confirmReceipt(tx.id)}>Confirm Receipt</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Available stock */}
      <Typography variant="h6" mb={1}>Available Stock</Typography>
      <table style={{ width:'100%', borderCollapse:'collapse' }}>
        <thead>
          <tr style={{ borderBottom:'1px solid gray' }}>
            <th>ID</th><th>Name</th><th>Qty</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.filter(i=>i.holder==='Retailer').map(item=>(
            <tr key={item.id} style={{ borderBottom:'1px solid #ccc' }}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.quantity}</td>
              <td>{item.status}</td>
              <td>
                <Button variant="contained" size="small" onClick={()=>simulateSale(item.id)} disabled={item.quantity<=0}>
                  Sell
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
