import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Pill, 
  UserCheck, 
  Settings,
  FileText,
  TrendingUp
} from 'lucide-react';
import { User } from '../../types';

interface SidebarProps {
  user: User;
  currentView: string;
  onViewChange: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, currentView, onViewChange }) => {
  const getMenuItems = () => {
    switch (user.role) {
      case 'admin':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'doctors', label: 'Doctors', icon: UserCheck },
          { id: 'patients', label: 'Patients', icon: Users },
          { id: 'pharmacy', label: 'Pharmacy', icon: Pill },
          { id: 'reports', label: 'Reports', icon: FileText },
          { id: 'settings', label: 'Settings', icon: Settings },
        ];
      case 'doctor':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'schedule', label: 'My Schedule', icon: Calendar },
          { id: 'patients', label: 'My Patients', icon: Users },
        ];
      case 'administration':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'patients', label: 'Patients', icon: Users },
          { id: 'appointments', label: 'Appointments', icon: Calendar },
          { id: 'reports', label: 'Reports', icon: FileText },
        ];
      case 'pharmacy':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'medicines', label: 'Medicines', icon: Pill },
          { id: 'transactions', label: 'Transactions', icon: TrendingUp },
          { id: 'reports', label: 'Reports', icon: FileText },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className="bg-white w-64 min-h-screen border-r border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 capitalize">
          {user.role} Panel
        </h2>
        <p className="text-sm text-gray-500">{user.name}</p>
      </div>

      <nav className="mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors ${
                isActive 
                  ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600' 
                  : 'text-gray-700'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;