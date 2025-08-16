import React from 'react';
import { Table, TableHead, TableRow, TableCell, TableBody, Chip, Button } from '@mui/material';

export default function TransactionsTable({ transactions, onConfirm, filterTo, title = 'Transactions' }) {
  const data = transactions
    .filter(t => (filterTo ? t.to === filterTo : true))
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  const cellStyle = { px: 2, py: 1 }; // horizontal + vertical padding

  return (
    <>
      <h3 style={{ marginTop: 24 }}>{title}</h3>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell sx={cellStyle}>Tx ID</TableCell>
            <TableCell sx={cellStyle}>Product</TableCell>
            <TableCell sx={cellStyle}>From</TableCell>
            <TableCell sx={cellStyle}>To</TableCell>
            <TableCell sx={cellStyle}>Status</TableCell>
            <TableCell sx={cellStyle}>Time</TableCell>
            {onConfirm && <TableCell sx={cellStyle} align="right">Action</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map(t => (
            <TableRow key={t.id}>
              <TableCell sx={cellStyle}>{t.id}</TableCell>
              <TableCell sx={cellStyle}>{t.productId}</TableCell>
              <TableCell sx={cellStyle}>{t.from}</TableCell>
              <TableCell sx={cellStyle}>{t.to}</TableCell>
              <TableCell sx={cellStyle}>
                <Chip
                  label={t.status}
                  color={t.status === 'Shipped' ? 'warning' : 'success'}
                  size="small"
                />
              </TableCell>
              <TableCell sx={cellStyle}>{new Date(t.timestamp).toLocaleString()}</TableCell>
              {onConfirm && (
                <TableCell sx={cellStyle} align="right">
                  <Button
                    size="small"
                    variant="contained"
                    disabled={t.status !== 'Shipped'}
                    onClick={() => onConfirm(t.id)}
                  >
                    Confirm Receipt
                  </Button>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
