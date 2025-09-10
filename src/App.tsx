import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Layout } from './components/layout/Layout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { HarvestPage } from './pages/HarvestPage';
import { ScanPage } from './pages/ScanPage';
import { BatchManagementPage } from './pages/BatchManagementPage';
import { ProcessingPage } from './pages/ProcessingPage';
import { ShippingPage } from './pages/ShippingPage';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }
  
  return user ? <Layout>{children}</Layout> : <Navigate to="/login" />;
};

const AppRoutes: React.FC = () => {
  const { user } = useAuth();
  
  if (!user) {
    return <Login />;
  }

  return (
    <Routes>
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      
      {/* Admin Routes */}
      {user.role === 'admin' && (
        <>
          <Route path="/admin/batches" element={<ProtectedRoute><BatchManagementPage /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute><div>User Management Page</div></ProtectedRoute>} />
          <Route path="/admin/settings" element={<ProtectedRoute><div>System Settings Page</div></ProtectedRoute>} />
          <Route path="/admin/analytics" element={<ProtectedRoute><div>Analytics Page</div></ProtectedRoute>} />
        </>
      )}
      
      {/* Farmer Routes */}
      {user.role === 'farmer' && (
        <>
          <Route path="/harvest" element={<ProtectedRoute><HarvestPage /></ProtectedRoute>} />
          <Route path="/locations" element={<ProtectedRoute><div>Locations Page</div></ProtectedRoute>} />
          <Route path="/reports" element={<ProtectedRoute><div>Reports Page</div></ProtectedRoute>} />
        </>
      )}
      
      {/* Processor Routes */}
      {user.role === 'processor' && (
        <>
          <Route path="/processing" element={<ProtectedRoute><ProcessingPage /></ProtectedRoute>} />
          <Route path="/documents" element={<ProtectedRoute><div>Documents Page</div></ProtectedRoute>} />
          <Route path="/reports" element={<ProtectedRoute><div>Reports Page</div></ProtectedRoute>} />
        </>
      )}
      
      {/* Lab Routes */}
      {user.role === 'lab' && (
        <>
          <Route path="/lab-reports" element={<ProtectedRoute><div>Lab Reports Page</div></ProtectedRoute>} />
          <Route path="/tracking" element={<ProtectedRoute><div>Sample Tracking Page</div></ProtectedRoute>} />
          <Route path="/certificates" element={<ProtectedRoute><div>Certificates Page</div></ProtectedRoute>} />
        </>
      )}
      
      {/* Distributor Routes */}
      {user.role === 'distributor' && (
        <>
          <Route path="/shipping" element={<ProtectedRoute><ShippingPage /></ProtectedRoute>} />
          <Route path="/tracking" element={<ProtectedRoute><div>Tracking Page</div></ProtectedRoute>} />
          <Route path="/delivery-reports" element={<ProtectedRoute><div>Delivery Reports Page</div></ProtectedRoute>} />
        </>
      )}
      
      {/* Customer Routes */}
      {user.role === 'customer' && (
        <>
          <Route path="/scan" element={<ProtectedRoute><ScanPage /></ProtectedRoute>} />
          <Route path="/source-map" element={<ProtectedRoute><div>Source Map Page</div></ProtectedRoute>} />
          <Route path="/my-scans" element={<ProtectedRoute><div>My Scans Page</div></ProtectedRoute>} />
        </>
      )}
      
      <Route path="/settings" element={<ProtectedRoute><div>Settings Page</div></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;