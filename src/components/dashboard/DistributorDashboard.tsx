import React from 'react';
import { Card } from '../ui/Card';
import { 
  Truck, 
  Package, 
  MapPin, 
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Navigation,
  FileText
} from 'lucide-react';

export const DistributorDashboard: React.FC = () => {
  const stats = [
    { icon: Truck, label: 'Active Shipments', value: '28', change: '+5' },
    { icon: Package, label: 'Delivered', value: '342', change: '+18' },
    { icon: Clock, label: 'In Transit', value: '15', change: '+3' },
    { icon: CheckCircle, label: 'On Time %', value: '94.2', change: '+2.1%' },
  ];

  const activeShipments = [
    { 
      id: 'SHIP-001', 
      batchId: 'ASH-2025-001',
      destination: 'Mumbai, Maharashtra',
      status: 'In Transit',
      progress: 65,
      estimatedDelivery: '2025-01-12',
      currentLocation: 'Pune, Maharashtra'
    },
    { 
      id: 'SHIP-002', 
      batchId: 'TUR-2025-002',
      destination: 'Delhi, NCR',
      status: 'Dispatched',
      progress: 25,
      estimatedDelivery: '2025-01-15',
      currentLocation: 'Jaipur, Rajasthan'
    },
    { 
      id: 'SHIP-003', 
      batchId: 'BRA-2025-003',
      destination: 'Bangalore, Karnataka',
      status: 'Out for Delivery',
      progress: 95,
      estimatedDelivery: '2025-01-11',
      currentLocation: 'Bangalore Hub'
    },
  ];

  const recentDeliveries = [
    { id: 1, batchId: 'NEE-2025-001', destination: 'Chennai', deliveryDate: '2025-01-10', rating: 5 },
    { id: 2, batchId: 'TUL-2025-002', destination: 'Kolkata', deliveryDate: '2025-01-09', rating: 4 },
    { id: 3, batchId: 'AML-2025-003', destination: 'Hyderabad', deliveryDate: '2025-01-08', rating: 5 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Dispatched': return 'bg-blue-100 text-blue-800';
      case 'In Transit': return 'bg-yellow-100 text-yellow-800';
      case 'Out for Delivery': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 50) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Distributor Dashboard</h1>
        <p className="text-gray-600">Manage shipments and track delivery progress.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-indigo-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <div className="flex items-baseline">
                    <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                    <p className="ml-2 text-sm font-medium text-indigo-600">{stat.change}</p>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Shipments */}
        <Card title="Active Shipments" subtitle="Current shipment tracking">
          <div className="space-y-4">
            {activeShipments.map((shipment) => (
              <div key={shipment.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{shipment.id}</h4>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(shipment.status)}`}>
                    {shipment.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  {shipment.batchId} → {shipment.destination}
                </p>
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  {shipment.currentLocation}
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div 
                    className={`h-2 rounded-full ${getProgressColor(shipment.progress)}`}
                    style={{ width: `${shipment.progress}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500">
                  ETA: {shipment.estimatedDelivery}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Deliveries */}
        <Card title="Recent Deliveries" subtitle="Successfully completed deliveries">
          <div className="space-y-3">
            {recentDeliveries.map((delivery) => (
              <div key={delivery.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">{delivery.batchId}</h4>
                  <p className="text-sm text-gray-600">{delivery.destination} • {delivery.deliveryDate}</p>
                </div>
                <div className="flex items-center">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < delivery.rating ? 'text-yellow-400' : 'text-gray-300'}>
                        ★
                      </span>
                    ))}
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
            <Truck className="w-8 h-8 text-indigo-600 mb-2" />
            <h3 className="font-medium text-gray-900">New Shipment</h3>
            <p className="text-sm text-gray-600">Create shipment</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Navigation className="w-8 h-8 text-blue-600 mb-2" />
            <h3 className="font-medium text-gray-900">Track Shipment</h3>
            <p className="text-sm text-gray-600">Real-time tracking</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <FileText className="w-8 h-8 text-green-600 mb-2" />
            <h3 className="font-medium text-gray-900">Delivery Reports</h3>
            <p className="text-sm text-gray-600">Generate reports</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <TrendingUp className="w-8 h-8 text-purple-600 mb-2" />
            <h3 className="font-medium text-gray-900">Analytics</h3>
            <p className="text-sm text-gray-600">Performance metrics</p>
          </button>
        </div>
      </Card>

      {/* Delivery Alerts */}
      <Card title="Delivery Alerts">
        <div className="space-y-3">
          <div className="flex items-center p-3 bg-red-50 border border-red-200 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-red-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-red-800">Delayed Shipment</p>
              <p className="text-xs text-red-600">SHIP-004 is 2 hours behind schedule due to traffic</p>
            </div>
          </div>
          
          <div className="flex items-center p-3 bg-green-50 border border-green-200 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-green-800">Delivery Completed</p>
              <p className="text-xs text-green-600">SHIP-003 successfully delivered to Bangalore</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};