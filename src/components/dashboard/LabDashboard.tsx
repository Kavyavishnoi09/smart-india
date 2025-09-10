import React from 'react';
import { Card } from '../ui/Card';
import { 
  FlaskConical, 
  FileCheck, 
  Clock, 
  TrendingUp,
  AlertCircle,
  CheckCircle,
  XCircle,
  Calendar
} from 'lucide-react';

export const LabDashboard: React.FC = () => {
  const stats = [
    { icon: FlaskConical, label: 'Total Tests', value: '156', change: '+23' },
    { icon: CheckCircle, label: 'Passed', value: '142', change: '91%' },
    { icon: XCircle, label: 'Failed', value: '14', change: '9%' },
    { icon: Clock, label: 'Pending', value: '8', change: '-2' },
  ];

  const recentTests = [
    { 
      id: 1, 
      sample: 'ASH-2025-001', 
      product: 'Ashwagandha', 
      farmer: 'Rajesh Kumar',
      status: 'completed',
      result: 'passed',
      date: '2025-01-10'
    },
    { 
      id: 2, 
      sample: 'TUR-2025-002', 
      product: 'Turmeric', 
      farmer: 'Priya Sharma',
      status: 'in-progress',
      result: null,
      date: '2025-01-09'
    },
    { 
      id: 3, 
      sample: 'BRA-2025-003', 
      product: 'Brahmi', 
      farmer: 'Suresh Patel',
      status: 'completed',
      result: 'failed',
      date: '2025-01-08'
    },
  ];

  const pendingApprovals = [
    { id: 1, certificate: 'Organic Cert - ASH-001', type: 'Quality Certificate' },
    { id: 2, certificate: 'Export Cert - TUR-002', type: 'Export Certificate' },
  ];

  const getStatusIcon = (status: string, result: string | null) => {
    if (status === 'in-progress') return <Clock className="w-4 h-4 text-yellow-600" />;
    if (result === 'passed') return <CheckCircle className="w-4 h-4 text-green-600" />;
    if (result === 'failed') return <XCircle className="w-4 h-4 text-red-600" />;
    return <Clock className="w-4 h-4 text-gray-400" />;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Lab Dashboard</h1>
        <p className="text-gray-600">Monitor testing progress and manage quality certificates.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <div className="flex items-baseline">
                    <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                    <p className="ml-2 text-sm font-medium text-blue-600">{stat.change}</p>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Tests */}
        <Card title="Recent Tests" subtitle="Latest sample test results">
          <div className="space-y-4">
            {recentTests.map((test) => (
              <div key={test.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center">
                    {getStatusIcon(test.status, test.result)}
                    <h4 className="font-medium text-gray-900 ml-2">{test.sample}</h4>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {test.product} • {test.farmer}
                  </p>
                  <p className="text-xs text-gray-500">{test.date}</p>
                </div>
                <div className="text-right">
                  {test.status === 'completed' && (
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      test.result === 'passed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {test.result}
                    </span>
                  )}
                  {test.status === 'in-progress' && (
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
                      In Progress
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Pending Approvals */}
        <Card title="Pending Approvals" subtitle="Certificates awaiting approval">
          <div className="space-y-4">
            {pendingApprovals.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <div>
                  <h4 className="font-medium text-amber-800">{item.certificate}</h4>
                  <p className="text-sm text-amber-600">{item.type}</p>
                </div>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 text-xs font-medium bg-emerald-600 text-white rounded hover:bg-emerald-700">
                    Approve
                  </button>
                  <button className="px-3 py-1 text-xs font-medium bg-red-600 text-white rounded hover:bg-red-700">
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card title="Quick Actions">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <FlaskConical className="w-8 h-8 text-blue-600 mb-2" />
            <h3 className="font-medium text-gray-900">New Test Report</h3>
            <p className="text-sm text-gray-600">Record test results</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <FileCheck className="w-8 h-8 text-green-600 mb-2" />
            <h3 className="font-medium text-gray-900">Issue Certificate</h3>
            <p className="text-sm text-gray-600">Generate quality certificate</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <TrendingUp className="w-8 h-8 text-purple-600 mb-2" />
            <h3 className="font-medium text-gray-900">Analytics</h3>
            <p className="text-sm text-gray-600">View test statistics</p>
          </button>
        </div>
      </Card>

      {/* Alerts */}
      <Card title="System Alerts">
        <div className="space-y-3">
          <div className="flex items-center p-3 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-red-800">Equipment Calibration Due</p>
              <p className="text-xs text-red-600">Spectrophotometer requires calibration by Jan 15</p>
            </div>
          </div>
          
          <div className="flex items-center p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <Calendar className="w-5 h-5 text-blue-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-blue-800">Compliance Audit Scheduled</p>
              <p className="text-xs text-blue-600">Government inspection on Jan 20, 2025</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};