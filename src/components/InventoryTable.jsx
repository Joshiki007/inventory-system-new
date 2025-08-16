import React from 'react';
import { Table, TableHead, TableRow, TableCell, TableBody, IconButton, Chip, Tooltip } from '@mui/material';
import { LocalShipping, CheckCircle, Edit } from '@mui/icons-material';

const rowBg = (q) => {
  if (q === 0) return '#ffe5e5';
  if (q > 0 && q <= 5) return '#fff5e6';
  return 'transparent';
};

export default function InventoryTable({
  items,
  allowShip = false,
  onShip,
  allowConfirm = false,
  onEditQty,
  extraActions
}) {
  return (
    <Table size="small">
      <TableHead>
        <TableRow>
          <TableCell>ID</TableCell>
          <TableCell>Name</TableCell>
          <TableCell>Category</TableCell>
          <TableCell>Quantity</TableCell>
          <TableCell>Status</TableCell>
          <TableCell>Holder</TableCell>
          <TableCell align="right">Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {items.map((i) => (
          <TableRow key={i.id} sx={{ backgroundColor: rowBg(i.quantity) }}>
            <TableCell>{i.id}</TableCell>
            <TableCell>{i.name}</TableCell>
            <TableCell>{i.category}</TableCell>
            <TableCell>{i.quantity}</TableCell>
            <TableCell>
              <Chip
                label={i.status}
                color={i.status === 'In Transit' ? 'warning' : 'success'}
                size="small"
              />
            </TableCell>
            <TableCell>{i.holder}</TableCell>
            <TableCell align="right" style={{ whiteSpace: 'nowrap' }}>
              {onEditQty && (
                <Tooltip title="Edit Quantity">
                  <IconButton size="small" onClick={() => {
                    const newQty = prompt('New quantity:', i.quantity);
                    if (newQty !== null) onEditQty(i.id, Number(newQty));
                  }}>
                    <Edit fontSize="inherit" />
                  </IconButton>
                </Tooltip>
              )}

              {allowShip && onShip && i.status === 'Available' && (
                <Tooltip title="Ship">
                  <IconButton size="small" onClick={() => onShip(i.id)}>
                    <LocalShipping fontSize="inherit" />
                  </IconButton>
                </Tooltip>
              )}

              {allowConfirm && i.status === 'In Transit' && (
                <Tooltip title="Awaiting confirmation">
                  <span>
                    <IconButton size="small" disabled>
                      <CheckCircle fontSize="inherit" />
                    </IconButton>
                  </span>
                </Tooltip>
              )}

              {extraActions ? extraActions(i) : null}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
