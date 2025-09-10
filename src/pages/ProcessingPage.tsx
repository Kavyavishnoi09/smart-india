import React from 'react';
import { ProcessingForm } from '../components/processing/ProcessingForm';

export const ProcessingPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Processing Management</h1>
        <p className="text-gray-600">Update processing information and upload documentation.</p>
      </div>
      <ProcessingForm />
    </div>
  );
};