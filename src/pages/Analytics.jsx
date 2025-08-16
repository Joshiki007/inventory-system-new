import React from 'react';
import { motion } from 'framer-motion';
import { Typography, Grid, Card, CardContent } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A569BD', '#FF6F61'];

export default function Analytics({ items = [], activity = [] }) {
  const totalQuantity = items.reduce((acc, i) => acc + Number(i.quantity || 0), 0);
  const lowStockCount = items.filter(i => i.quantity > 0 && i.quantity <= 5).length;
  const outOfStockCount = items.filter(i => i.quantity === 0).length;

  const barData = items.map(item => ({ name: item.name, quantity: item.quantity }));
  const categoryData = items.reduce((acc, item) => {
    const existing = acc.find(c => c.name === item.category);
    if (existing) existing.value += Number(item.quantity || 0);
    else acc.push({ name: item.category, value: Number(item.quantity || 0) });
    return acc;
  }, []);

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} transition={{ duration:0.5 }}>
      <Typography variant="h4" mb={2}>Inventory Analytics</Typography>

      <Grid container spacing={2} mb={2}>
        <Grid item xs={12} sm={3}>
          <Card><CardContent>
            <Typography>Total Items</Typography>
            <Typography variant="h5">{items.length}</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Card><CardContent>
            <Typography>Total Quantity</Typography>
            <Typography variant="h5">{totalQuantity}</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Card><CardContent>
            <Typography>Low Stock Items</Typography>
            <Typography variant="h5" color="orange">{lowStockCount}</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Card><CardContent>
            <Typography>Out of Stock Items</Typography>
            <Typography variant="h5" color="red">{outOfStockCount}</Typography>
          </CardContent></Card>
        </Grid>
      </Grid>

      <Typography variant="h6" mt={3}>Quantity per Item</Typography>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={barData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="quantity" fill="#3498db" />
        </BarChart>
      </ResponsiveContainer>

      <Typography variant="h6" mt={3}>Quantity per Category</Typography>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
            {categoryData.map((entry,index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>

      <Typography variant="h6" mt={3}>Recent Activity</Typography>
      <table style={{ width:'100%', marginTop:10, borderCollapse:'collapse' }}>
        <thead>
          <tr style={{ borderBottom:'1px solid gray' }}>
            <th>Action</th><th>Item</th><th>Role</th><th>Time</th>
          </tr>
        </thead>
        <tbody>
          {activity.slice(0,5).map((a,i) => (
            <tr key={i} style={{ borderBottom:'1px solid #ccc' }}>
              <td>{a.type || '-'}</td>
              <td>{a.item || '-'}</td>
              <td>{a.role || '-'}</td>
              <td>{a.timestamp ? new Date(a.timestamp).toLocaleTimeString() : '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}
