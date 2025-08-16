import React, { useMemo } from 'react';
import { Grid, Card, CardContent, Typography } from '@mui/material';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#0088FE','#00C49F','#FFBB28','#FF8042','#A569BD','#FF6F61','#2ECC71','#3498DB'];

export default function Analytics({ items }) {
  const totalQty = items.reduce((a, b) => a + b.quantity, 0);
  const low = items.filter(i => i.quantity > 0 && i.quantity <= 5).length;
  const out = items.filter(i => i.quantity === 0).length;

  const barData = items.map(i => ({ name: i.name, quantity: i.quantity }));

  const pieData = useMemo(() => {
    const agg = items.reduce((acc, i) => {
      acc[i.category] = (acc[i.category] || 0) + i.quantity;
      return acc;
    }, {});
    return Object.entries(agg).map(([cat, value]) => ({ name: cat, value }));
  }, [items]);

  return (
    <>
      <Grid container spacing={2} sx={{ mt: 1, mb: 2 }}>
        <Grid item xs={12} md={3}>
          <Card><CardContent>
            <Typography>Total Items</Typography>
            <Typography variant="h5">{items.length}</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card><CardContent>
            <Typography>Total Quantity</Typography>
            <Typography variant="h5">{totalQty}</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card><CardContent>
            <Typography>Low Stock</Typography>
            <Typography color="orange" variant="h5">{low}</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card><CardContent>
            <Typography>Out of Stock</Typography>
            <Typography color="red" variant="h5">{out}</Typography>
          </CardContent></Card>
        </Grid>
      </Grid>

      <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>Quantity per Item</Typography>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={barData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="quantity" />
        </BarChart>
      </ResponsiveContainer>

      <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>Quantity per Category</Typography>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={100}>
            {pieData.map((entry, index) => (
              <Cell key={`c-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </>
  );
}
