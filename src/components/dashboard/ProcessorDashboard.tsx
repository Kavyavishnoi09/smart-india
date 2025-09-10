import React from 'react';
import { Card } from '../ui/Card';
import { 
  Package, 
  FileText, 
  Clock, 
  TrendingUp,
  AlertCircle,
  CheckCircle,
  XCircle,
  Upload,
  Activity
} from 'lucide-react';

export const ProcessorDashboard: React.FC = () => {
  const stats = [
    { icon: Package, label: 'Batches Processing', value: '34', change: '+8' },
    { icon: CheckCircle, label: 'Completed', value: '156', change: '+12' },
    { icon: Clock, label: 'Pending', value: '12', change: '-3' },
    { icon: FileText, label: 'Documents', value: '89', change: '+15' },
  ];

  const processingBatches = [
    { 
      id: 'ASH-2025-001', 
      species: 'Ashwagandha', 
      farmer: 'Rajesh Kumar',
      stage: 'Drying',
      progress: 75,
      expectedCompletion: '2025-01-15'
    },
    { 
      id: 'TUR-2025-002', 
      species: 'Turmeric', 
      farmer: 'Priya Sharma',
      stage: 'Grinding',
      progress: 45,
      expectedCompletion: '2025-01-18'
    },
    { 
      id: 'BRA-2025-003', 
      species: 'Brahmi', 
      farmer: 'Suresh Patel',
      stage: 'Packaging',
      progress: 90,
      expectedCompletion: '2025-01-12'
    },
  ];

  const recentDocuments = [
    { id: 1, name: 'Processing Certificate - ASH-001', type: 'Certificate', uploadDate: '2025-01-10' },
    { id: 2, name: 'Quality Report - TUR-002', type: 'Report', uploadDate: '2025-01-09' },
    { id: 3, name: 'Processing Log - BRA-003', type: 'Log', uploadDate: '2025-01-08' },
  ];

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 50) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Processor Dashboard</h1>
        <p className="text-gray-600">Monitor processing operations and manage documentation.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <div className="flex items-baseline">
                    <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                    <p className="ml-2 text-sm font-medium text-orange-600">{stat.change}</p>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Processing Batches */}
        <Card title="Active Processing" subtitle="Current batch processing status">
          <div className="space-y-4">
            {processingBatches.map((batch) => (
              <div key={batch.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{batch.id}</h4>
                  <span className="text-sm text-gray-600">{batch.progress}%</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  {batch.species} • {batch.stage}
                </p>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div 
                    className={`h-2 rounded-full ${getProgressColor(batch.progress)}`}
                    style={{ width: `${batch.progress}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500">
                  Expected completion: {batch.expectedCompletion}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Documents */}
        <Card title="Recent Documents" subtitle="Recently uploaded processing documents">
          <div className="space-y-3">
            {recentDocuments.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <FileText className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">{doc.name}</p>
                    <p className="text-sm text-gray-600">{doc.type} • {doc.uploadDate}</p>
                  </div>
                </div>
                <button className="text-orange-600 hover:text-orange-800">
                  <Upload className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card title="Quick Actions">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Package className="w-8 h-8 text-orange-600 mb-2" />
            <h3 className="font-medium text-gray-900">Update Processing</h3>
            <p className="text-sm text-gray-600">Update batch status</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Upload className="w-8 h-8 text-blue-600 mb-2" />
            <h3 className="font-medium text-gray-900">Upload Documents</h3>
            <p className="text-sm text-gray-600">Add processing docs</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <TrendingUp className="w-8 h-8 text-green-600 mb-2" />
            <h3 className="font-medium text-gray-900">View Reports</h3>
            <p className="text-sm text-gray-600">Processing analytics</p>
          </button>
        </div>
      </Card>

      {/* Processing Alerts */}
      <Card title="Processing Alerts">
        <div className="space-y-3">
          <div className="flex items-center p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-yellow-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-yellow-800">Temperature Alert</p>
              <p className="text-xs text-yellow-600">Drying chamber 2 temperature above optimal range</p>
            </div>
          </div>
          
          <div className="flex items-center p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <Activity className="w-5 h-5 text-blue-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-blue-800">Processing Complete</p>
              <p className="text-xs text-blue-600">Batch BRA-2025-003 ready for quality check</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};