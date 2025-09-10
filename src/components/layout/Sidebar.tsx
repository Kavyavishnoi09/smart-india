import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Home, 
  Leaf, 
  QrCode, 
  FlaskConical, 
  BarChart3, 
  Map, 
  FileText,
  Settings,
  Users,
  Package,
  Truck,
  Shield,
  Database
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = {
    admin: [
      { icon: Home, label: 'Dashboard', path: '/dashboard' },
      { icon: Database, label: 'All Batches', path: '/admin/batches' },
      { icon: Users, label: 'User Management', path: '/admin/users' },
      { icon: Shield, label: 'System Settings', path: '/admin/settings' },
      { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
    ],
    farmer: [
      { icon: Home, label: 'Dashboard', path: '/dashboard' },
      { icon: Leaf, label: 'Record Harvest', path: '/harvest' },
      { icon: Map, label: 'My Locations', path: '/locations' },
      { icon: FileText, label: 'Reports', path: '/reports' },
    ],
    processor: [
      { icon: Home, label: 'Dashboard', path: '/dashboard' },
      { icon: Package, label: 'Processing', path: '/processing' },
      { icon: FileText, label: 'Documents', path: '/documents' },
      { icon: BarChart3, label: 'Reports', path: '/reports' },
    ],
    lab: [
      { icon: Home, label: 'Dashboard', path: '/dashboard' },
      { icon: FlaskConical, label: 'Lab Reports', path: '/lab-reports' },
      { icon: QrCode, label: 'Sample Tracking', path: '/tracking' },
      { icon: FileText, label: 'Certificates', path: '/certificates' },
    ],
    distributor: [
      { icon: Home, label: 'Dashboard', path: '/dashboard' },
      { icon: Truck, label: 'Shipping', path: '/shipping' },
      { icon: Map, label: 'Tracking', path: '/tracking' },
      { icon: FileText, label: 'Delivery Reports', path: '/delivery-reports' },
    ],
    customer: [
      { icon: Home, label: 'Dashboard', path: '/dashboard' },
      { icon: QrCode, label: 'Scan Product', path: '/scan' },
      { icon: Map, label: 'Source Map', path: '/source-map' },
      { icon: FileText, label: 'My Scans', path: '/my-scans' },
    ],
  };

  const currentMenuItems = menuItems[user?.role || 'farmer'];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-gray-600 bg-opacity-50 z-20 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-lg transform 
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        transition-transform duration-300 ease-in-out
        md:translate-x-0 md:static md:inset-0
      `}>
        <div className="flex flex-col h-full">
          <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
            <nav className="mt-5 flex-1 px-2 space-y-1">
              {currentMenuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => {
                      navigate(item.path);
                      onClose();
                    }}
                    className={`
                      group flex items-center px-2 py-2 text-sm font-medium rounded-md w-full text-left
                      ${isActive 
                        ? 'bg-emerald-100 text-emerald-900' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }
                    `}
                  >
                    <Icon className={`
                      mr-3 flex-shrink-0 h-6 w-6
                      ${isActive ? 'text-emerald-500' : 'text-gray-400 group-hover:text-gray-500'}
                    `} />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
            <button
              onClick={() => navigate('/settings')}
              className="flex-shrink-0 w-full group block text-left"
            >
              <div className="flex items-center">
                <Settings className="inline-block h-6 w-6 text-gray-400 group-hover:text-gray-500" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                    Settings
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};