import React from 'react';
import { ShippingForm } from '../components/shipping/ShippingForm';

export const ShippingPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Shipping Management</h1>
        <p className="text-gray-600">Manage shipments and track delivery progress.</p>
      </div>
      <ShippingForm />
    </div>
  );
};