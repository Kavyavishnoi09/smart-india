import React from 'react';
import { Card } from '../ui/Card';
import { 
  Users, 
  Package, 
  Shield, 
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Database,
  Activity,
  FileText
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const stats = [
    { icon: Package, label: 'Total Batches', value: '1,247', change: '+23' },
    { icon: Users, label: 'Active Users', value: '89', change: '+12' },
    { icon: CheckCircle, label: 'Verified Batches', value: '1,156', change: '92.7%' },
    { icon: AlertTriangle, label: 'Pending Issues', value: '8', change: '-3' },
  ];

  const recentBatches = [
    { 
      id: 'ASH-2025-001', 
      species: 'Ashwagandha', 
      farmer: 'Rajesh Kumar',
      stage: 'Tested',
      status: 'verified',
      date: '2025-01-10'
    },
    { 
      id: 'TUR-2025-002', 
      species: 'Turmeric', 
      farmer: 'Priya Sharma',
      stage: 'Processing',
      status: 'in-progress',
      date: '2025-01-09'
    },
    { 
      id: 'BRA-2025-003', 
      species: 'Brahmi', 
      farmer: 'Suresh Patel',
      stage: 'Dispatched',
      status: 'completed',
      date: '2025-01-08'
    },
  ];

  const systemAlerts = [
    { id: 1, type: 'security', message: 'Multiple failed login attempts detected', severity: 'high' },
    { id: 2, type: 'system', message: 'Database backup completed successfully', severity: 'low' },
    { id: 3, type: 'compliance', message: 'Batch TUR-2025-015 requires admin approval', severity: 'medium' },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'completed': return <CheckCircle className="w-4 h-4 text-blue-600" />;
      case 'in-progress': return <Activity className="w-4 h-4 text-yellow-600" />;
      default: return <XCircle className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600">System overview and management controls.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-red-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <div className="flex items-baseline">
                    <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                    <p className="ml-2 text-sm font-medium text-red-600">{stat.change}</p>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Batches */}
        <Card title="Recent Batches" subtitle="Latest batch activities">
          <div className="space-y-4">
            {recentBatches.map((batch) => (
              <div key={batch.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center">
                    {getStatusIcon(batch.status)}
                    <h4 className="font-medium text-gray-900 ml-2">{batch.id}</h4>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {batch.species} • {batch.farmer}
                  </p>
                  <p className="text-xs text-gray-500">{batch.date}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    batch.stage === 'Tested' ? 'bg-green-100 text-green-800' :
                    batch.stage === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                    batch.stage === 'Dispatched' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {batch.stage}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* System Alerts */}
        <Card title="System Alerts" subtitle="Recent system notifications">
          <div className="space-y-4">
            {systemAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-3 rounded-lg border ${
                  alert.severity === 'high' ? 'bg-red-50 border-red-200' :
                  alert.severity === 'medium' ? 'bg-yellow-50 border-yellow-200' :
                  'bg-blue-50 border-blue-200'
                }`}
              >
                <div className="flex items-start">
                  <AlertTriangle
                    className={`w-4 h-4 mt-0.5 mr-2 ${
                      alert.severity === 'high' ? 'text-red-600' :
                      alert.severity === 'medium' ? 'text-yellow-600' :
                      'text-blue-600'
                    }`}
                  />
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        alert.severity === 'high' ? 'text-red-800' :
                        alert.severity === 'medium' ? 'text-yellow-800' :
                        'text-blue-800'
                      }`}
                    >
                      {alert.message}
                    </p>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium mt-1 ${
                        alert.severity === 'high' ? 'bg-red-100 text-red-700' :
                        alert.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {alert.severity} priority
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card title="Quick Actions">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Database className="w-8 h-8 text-red-600 mb-2" />
            <h3 className="font-medium text-gray-900">Manage Batches</h3>
            <p className="text-sm text-gray-600">View all batches</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Users className="w-8 h-8 text-blue-600 mb-2" />
            <h3 className="font-medium text-gray-900">User Management</h3>
            <p className="text-sm text-gray-600">Manage user accounts</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Shield className="w-8 h-8 text-green-600 mb-2" />
            <h3 className="font-medium text-gray-900">Security Settings</h3>
            <p className="text-sm text-gray-600">System security</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <FileText className="w-8 h-8 text-purple-600 mb-2" />
            <h3 className="font-medium text-gray-900">Generate Reports</h3>
            <p className="text-sm text-gray-600">System analytics</p>
          </button>
        </div>
      </Card>
    </div>
  );
};