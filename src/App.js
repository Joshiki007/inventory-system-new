import React, { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Pages
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ManufacturerDashboard from './pages/ManufacturerDashboard';
import WarehouseDashboard from './pages/WarehouseDashboard';
import RetailerDashboard from './pages/RetailerDashboard';

// Routes
import ProtectedRoute from './routes/ProtectedRoute';

// Components
import Navbar from './components/Navbar';

// Mock Data
import { items as initialItems } from './data/initialItems';
import { transactions as initialTx } from './data/initialTransactions';

export default function App() {
  const [userRole, setUserRole] = useState('');
  const [items, setItems] = useState(initialItems);
  const [transactions, setTransactions] = useState(initialTx);
  const [users, setUsers] = useState([
    { id: 1, name: 'Aditya', role: 'Admin' },
    { id: 2, name: 'Dev', role: 'Manufacturer' },
    { id: 3, name: 'Elis', role: 'Warehouse' },
    { id: 4, name: 'Joshan', role: 'Retailer' },
  ]);

  const navigate = useNavigate();
  const navVisible = !!userRole;

  // --- Common Functions ---
  const logout = () => {
    setUserRole('');
    navigate('/login');
  };

  // --- Admin ---
  const addUser = (name, role) => {
    const id = users.length ? users[users.length - 1].id + 1 : 1;
    setUsers([...users, { id, name, role }]);
    toast.success('User added');
  };
  const removeUser = (id) => {
    setUsers(users.filter(u => u.id !== id));
    toast.success('User removed');
  };

  // --- Manufacturer ---
  const addItem = ({ name, quantity, category }) => {
    const id = items.length ? items[items.length - 1].id + 1 : 1;
    setItems([...items, { id, name, quantity: Number(quantity), category, status: 'Created', holder: 'Manufacturer' }]);
  };
  const shipItem = (id) => {
    const item = items.find(i => i.id === id);
    if (!item) return;
    const nextHolder = item.holder === 'Manufacturer' ? 'Warehouse' : 'Retailer';
    setItems(items.map(i => i.id === id ? { ...i, holder: nextHolder, status: 'Shipped' } : i));
    setTransactions([...transactions, { 
      id: transactions.length + 1, 
      productId: id, 
      from: item.holder, 
      to: nextHolder, 
      status: 'Shipped', 
      timestamp: new Date() 
    }]);
    toast.success('Item shipped');
  };

  // --- Warehouse ---
  const receiveItem = (id) => {
    setItems(items.map(i => i.id === id ? { ...i, status: 'Received' } : i));
    toast.success('Item received');
  };

  // --- Retailer ---
  const confirmReceipt = (txId) => {
    const tx = transactions.find(t => t.id === txId);
    if (!tx) return;
    setItems(items.map(i => i.id === tx.productId ? { ...i, holder: 'Retailer', status: 'Received' } : i));
    setTransactions(transactions.map(t => t.id === txId ? { ...t, status: 'Received' } : t));
    toast.success('Receipt confirmed');
  };

  const simulateSale = (itemId) => {
    setItems(items.map(i => i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i));
    toast.success('Item sold');
  };

  // --- Routes ---
  return (
    <>
      {navVisible && <Navbar role={userRole} onLogout={logout} />}

      <Routes>
        <Route path="/" element={userRole ? <Navigate to={`/${userRole.toLowerCase()}`} /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login setUserRole={setUserRole} />} />

        {/* Admin */}
        <Route path="/admin" element={
          <ProtectedRoute role={userRole} allowedRoles={['Admin']}>
            <AdminDashboard 
              users={users} addUser={addUser} removeUser={removeUser} 
              items={items} transactions={transactions} 
            />
          </ProtectedRoute>
        }/>

        {/* Manufacturer */}
        <Route path="/manufacturer" element={
          <ProtectedRoute role={userRole} allowedRoles={['Manufacturer']}>
            <ManufacturerDashboard items={items} addItem={addItem} shipItem={shipItem} />
          </ProtectedRoute>
        }/>

        {/* Warehouse */}
        <Route path="/warehouse" element={
          <ProtectedRoute role={userRole} allowedRoles={['Warehouse']}>
            <WarehouseDashboard items={items} transactions={transactions} receiveItem={receiveItem} shipItem={shipItem} />
          </ProtectedRoute>
        }/>

        {/* Retailer */}
        <Route path="/retailer" element={
          <ProtectedRoute role={userRole} allowedRoles={['Retailer']}>
            <RetailerDashboard 
              items={items} transactions={transactions} 
              confirmReceipt={confirmReceipt} simulateSale={simulateSale} 
            />
          </ProtectedRoute>
        }/>

        <Route path="*" element={<div style={{textAlign:'center', marginTop:50}}>Page not found. Go <a href="/login">Login</a></div>} />
      </Routes>

      <ToastContainer position="top-right" autoClose={1800} />
    </>
  );
}
