import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { AdminDashboard } from '../components/dashboard/AdminDashboard';
import { FarmerDashboard } from '../components/dashboard/FarmerDashboard';
import { ProcessorDashboard } from '../components/dashboard/ProcessorDashboard';
import { LabDashboard } from '../components/dashboard/LabDashboard';
import { DistributorDashboard } from '../components/dashboard/DistributorDashboard';
import { CustomerDashboard } from '../components/dashboard/CustomerDashboard';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const renderDashboard = () => {
    switch (user?.role) {
      case 'admin':
        return <AdminDashboard />;
      case 'farmer':
        return <FarmerDashboard />;
      case 'processor':
        return <ProcessorDashboard />;
      case 'lab':
        return <LabDashboard />;
      case 'distributor':
        return <DistributorDashboard />;
      case 'customer':
        return <CustomerDashboard />;
      default:
        return <div>Loading...</div>;
    }
  };

  return renderDashboard();
};