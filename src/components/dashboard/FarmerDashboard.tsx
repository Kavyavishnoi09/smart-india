import React from 'react';
import { Card } from '../ui/Card';
import { 
  Leaf, 
  MapPin, 
  Calendar, 
  TrendingUp,
  Package,
  DollarSign,
  Users,
  AlertTriangle
} from 'lucide-react';

export const FarmerDashboard: React.FC = () => {
  const stats = [
    { icon: Leaf, label: 'Total Harvests', value: '24', change: '+12%' },
    { icon: Package, label: 'Species Grown', value: '8', change: '+2' },
    { icon: DollarSign, label: 'Revenue (₹)', value: '45,600', change: '+18%' },
    { icon: MapPin, label: 'Locations', value: '3', change: '0' },
  ];

  const recentHarvests = [
    { id: 1, species: 'Ashwagandha', date: '2025-01-10', quantity: '25 kg', location: 'Field A' },
    { id: 2, species: 'Turmeric', date: '2025-01-08', quantity: '40 kg', location: 'Field B' },
    { id: 3, species: 'Brahmi', date: '2025-01-05', quantity: '15 kg', location: 'Field A' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Farmer Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's your farming overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-emerald-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <div className="flex items-baseline">
                    <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                    <p className="ml-2 text-sm font-medium text-green-600">{stat.change}</p>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Harvests */}
        <Card title="Recent Harvests" subtitle="Your latest recorded harvests">
          <div className="space-y-4">
            {recentHarvests.map((harvest) => (
              <div key={harvest.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">{harvest.species}</h4>
                  <p className="text-sm text-gray-600">{harvest.location} • {harvest.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-emerald-600">{harvest.quantity}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Weather & Alerts */}
        <Card title="Weather & Alerts" subtitle="Current conditions and notifications">
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 text-blue-600 mr-2" />
                <div>
                  <h4 className="font-medium text-blue-800">Weather Today</h4>
                  <p className="text-sm text-blue-600">Sunny, 28°C • Good harvesting conditions</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-center">
                <AlertTriangle className="w-5 h-5 text-amber-600 mr-2" />
                <div>
                  <h4 className="font-medium text-amber-800">Compliance Alert</h4>
                  <p className="text-sm text-amber-600">Lab test results pending for Batch #A123</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card title="Quick Actions">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Leaf className="w-8 h-8 text-emerald-600 mb-2" />
            <h3 className="font-medium text-gray-900">Record Harvest</h3>
            <p className="text-sm text-gray-600">Log new herb collection</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <MapPin className="w-8 h-8 text-blue-600 mb-2" />
            <h3 className="font-medium text-gray-900">View Locations</h3>
            <p className="text-sm text-gray-600">Manage harvest sites</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <TrendingUp className="w-8 h-8 text-purple-600 mb-2" />
            <h3 className="font-medium text-gray-900">View Reports</h3>
            <p className="text-sm text-gray-600">Analytics and insights</p>
          </button>
        </div>
      </Card>
    </div>
  );
};