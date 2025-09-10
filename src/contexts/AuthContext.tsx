import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';

interface User {
  id: string;
  email: string;
  role: 'admin' | 'farmer' | 'processor' | 'lab' | 'distributor' | 'customer';
  name: string;
  permissions: string[];
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const login = async (email: string, password: string) => {
    try {
      // Mock API call - replace with actual API
      const mockUsers = [
        { id: '1', email: 'admin@example.com', password: 'password', role: 'admin' as const, name: 'System Admin', permissions: ['view_all', 'manage_all', 'delete_batches'] },
        { id: '2', email: 'farmer@example.com', password: 'password', role: 'farmer' as const, name: 'John Farmer', permissions: ['create_batch', 'view_own_batches', 'upload_certificates'] },
        { id: '3', email: 'processor@example.com', password: 'password', role: 'processor' as const, name: 'Processing Co.', permissions: ['update_processing', 'upload_documents', 'view_assigned_batches'] },
        { id: '4', email: 'lab@example.com', password: 'password', role: 'lab' as const, name: 'Dr. Lab Tech', permissions: ['add_test_results', 'upload_lab_certificates', 'view_test_batches'] },
        { id: '5', email: 'distributor@example.com', password: 'password', role: 'distributor' as const, name: 'Distribution Ltd.', permissions: ['manage_shipping', 'track_delivery', 'view_packaged_batches'] },
        { id: '6', email: 'customer@example.com', password: 'password', role: 'customer' as const, name: 'Customer User', permissions: ['scan_qr', 'view_batch_history'] },
      ];

      const mockUser = mockUsers.find(u => u.email === email && u.password === password);
      if (!mockUser) throw new Error('Invalid credentials');

      const token = 'mock-jwt-token';
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(mockUser));
      setUser({ id: mockUser.id, email: mockUser.email, role: mockUser.role, name: mockUser.name, permissions: mockUser.permissions });
    } catch (error) {
      throw new Error('Login failed');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
      } catch (error) {
        logout();
      }
    }
    setLoading(false);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};