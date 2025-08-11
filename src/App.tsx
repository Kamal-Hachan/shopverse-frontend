import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import Login from './pages/Login'
import AdminLayout from './layouts/AdminLayout'
import CashierLayout from './layouts/CashierLayout'
import InventoryLayout from './layouts/InventoryLayout'
import ProtectedRoute from './components/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Inventory from './pages/Inventory'
import Settings from './pages/Settings'
import POS from './pages/POS'
import Transactions from './pages/Transactions'
import StockLevels from './pages/StockLevels'
import Reports from './pages/Reports'
import Analytics from './pages/Analytics'
import Users from './pages/Users'
import Sales from './pages/Sales'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Super Admin Routes */}
        <Route path="/super-admin/*" element={
          <ProtectedRoute allowedRoles={['super_admin']}>
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="users" element={<Users />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="sales" element={<Sales />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        
        {/* Admin Routes */}
        <Route path="/admin/*" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="users" element={<Users />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="sales" element={<Sales />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        
        {/* Cashier Routes */}
        <Route path="/cashier/*" element={
          <ProtectedRoute allowedRoles={['cashier']}>
            <CashierLayout />
          </ProtectedRoute>
        }>
          <Route index element={<POS />} />
          <Route path="pos" element={<POS />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="products" element={<Products />} />
        </Route>
        
        {/* Inventory Manager Routes */}
        <Route path="/inventory/*" element={
          <ProtectedRoute allowedRoles={['inventory_manager']}>
            <InventoryLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Inventory />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="stock-levels" element={<StockLevels />} />
          <Route path="reports" element={<Reports />} />
        </Route>
        
        <Route path="/" element={<Login />} />
      </Routes>
    </AuthProvider>
  )
}
