import React from 'react';
import { HarvestForm } from '../components/harvest/HarvestForm';

export const HarvestPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Record New Harvest</h1>
        <p className="text-gray-600">Log your herb collection details for blockchain tracking.</p>
      </div>
      <HarvestForm />
    </div>
  );
};