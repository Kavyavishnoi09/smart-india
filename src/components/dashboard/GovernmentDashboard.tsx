import React from 'react';
import { Card } from '../ui/Card';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { 
  BarChart3, 
  TrendingUp, 
  Shield, 
  AlertTriangle,
  Users,
  MapPin,
  FileCheck,
  Activity
} from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export const GovernmentDashboard: React.FC = () => {
  const stats = [
    { icon: Users, label: 'Registered Farmers', value: '2,847', change: '+12%' },
    { icon: Shield, label: 'Compliance Rate', value: '94.2%', change: '+2.1%' },
    { icon: FileCheck, label: 'Certificates Issued', value: '1,523', change: '+8%' },
    { icon: AlertTriangle, label: 'Violations', value: '23', change: '-15%' },
  ];

  const monthlyHarvests = {
    labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'],
    datasets: [
      {
        label: 'Harvest Volume (tons)',
        data: [45, 52, 48, 61, 55, 67, 73],
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
        borderColor: 'rgba(16, 185, 129, 1)',
        borderWidth: 2,
      },
    ],
  };

  const complianceData = {
    labels: ['Compliant', 'Warnings', 'Violations'],
    datasets: [
      {
        data: [94.2, 4.3, 1.5],
        backgroundColor: [
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderWidth: 0,
      },
    ],
  };

  const speciesDistribution = {
    labels: ['Ashwagandha', 'Turmeric', 'Brahmi', 'Neem', 'Tulsi', 'Others'],
    datasets: [
      {
        label: 'Harvest Volume',
        data: [28, 22, 15, 12, 10, 13],
        backgroundColor: [
          'rgba(16, 185, 129, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(147, 51, 234, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(236, 72, 153, 0.8)',
          'rgba(107, 114, 128, 0.8)',
        ],
      },
    ],
  };

  const recentAlerts = [
    { id: 1, type: 'violation', message: 'Lab certification expired - AyurLab Center', severity: 'high' },
    { id: 2, type: 'compliance', message: 'New farmer registration requires verification', severity: 'medium' },
    { id: 3, type: 'quality', message: 'Quality parameters below standard - Batch TUR-2025-015', severity: 'high' },
  ];

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
    },
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Government Dashboard</h1>
        <p className="text-gray-600">Monitor compliance, track harvests, and ensure quality standards.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-amber-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <div className="flex items-baseline">
                    <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                    <p className={`ml-2 text-sm font-medium ${
                      stat.change.startsWith('+') ? 'text-green-600' : 
                      stat.change.startsWith('-') ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {stat.change}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Monthly Harvest Trends" subtitle="Volume tracking over time">
          <div className="h-64">
            <Line data={monthlyHarvests} options={chartOptions} />
          </div>
        </Card>

        <Card title="Compliance Overview" subtitle="Current compliance status">
          <div className="h-64 flex items-center justify-center">
            <div className="w-48">
              <Doughnut data={complianceData} options={chartOptions} />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Species Distribution */}
        <Card title="Species Distribution" subtitle="Harvest by herb type" className="lg:col-span-2">
          <div className="h-64">
            <Bar data={speciesDistribution} options={chartOptions} />
          </div>
        </Card>

        {/* Recent Alerts */}
        <Card title="Recent Alerts" subtitle="Priority notifications">
          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-3 rounded-lg border ${
                  alert.severity === 'high'
                    ? 'bg-red-50 border-red-200'
                    : 'bg-yellow-50 border-yellow-200'
                }`}
              >
                <div className="flex items-start">
                  <AlertTriangle
                    className={`w-4 h-4 mt-0.5 mr-2 ${
                      alert.severity === 'high' ? 'text-red-600' : 'text-yellow-600'
                    }`}
                  />
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        alert.severity === 'high' ? 'text-red-800' : 'text-yellow-800'
                      }`}
                    >
                      {alert.message}
                    </p>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium mt-1 ${
                        alert.severity === 'high'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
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
            <BarChart3 className="w-8 h-8 text-amber-600 mb-2" />
            <h3 className="font-medium text-gray-900">Generate Report</h3>
            <p className="text-sm text-gray-600">Compliance analytics</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <MapPin className="w-8 h-8 text-blue-600 mb-2" />
            <h3 className="font-medium text-gray-900">Regional Analysis</h3>
            <p className="text-sm text-gray-600">Geographic insights</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Users className="w-8 h-8 text-green-600 mb-2" />
            <h3 className="font-medium text-gray-900">Farmer Directory</h3>
            <p className="text-sm text-gray-600">Manage registrations</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Activity className="w-8 h-8 text-purple-600 mb-2" />
            <h3 className="font-medium text-gray-900">Audit Trail</h3>
            <p className="text-sm text-gray-600">Transaction history</p>
          </button>
        </div>
      </Card>
    </div>
  );
};