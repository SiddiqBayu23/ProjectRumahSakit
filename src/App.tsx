import React, { useState, useEffect } from 'react';
import Navbar from './components/common/Navbar';
import Sidebar from './components/common/Sidebar';
import LoginModal from './components/common/LoginModal';
import LandingPage from './components/LandingPage';
import AdminDashboard from './components/admin/AdminDashboard';
import DoctorDashboard from './components/doctor/DoctorDashboard';
import AdministrationDashboard from './components/administration/AdministrationDashboard';
import PharmacyDashboard from './components/pharmacy/PharmacyDashboard';
import { User } from './types';
import { getCurrentUser, setCurrentUser, logout } from './utils/auth';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    setCurrentUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
    logout();
    setCurrentView('dashboard');
  };

  const renderContent = () => {
    if (!user) return <LandingPage />;

    switch (currentView) {
      case 'dashboard':
        switch (user.role) {
          case 'admin':
            return <AdminDashboard />;
          case 'doctor':
            return <DoctorDashboard user={user} />;
          case 'administration':
            return <AdministrationDashboard />;
          case 'pharmacy':
            return <PharmacyDashboard />;
          default:
            return <div>Invalid user role</div>;
        }
      case 'schedule':
        if (user.role === 'doctor') {
          return <DoctorDashboard user={user} />;
        }
        break;
      case 'patients':
        if (user.role === 'administration' || user.role === 'admin') {
          return <AdministrationDashboard />;
        }
        break;
      case 'medicines':
      case 'transactions':
        if (user.role === 'pharmacy' || user.role === 'admin') {
          return <PharmacyDashboard />;
        }
        break;
      default:
        return <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-900">Coming Soon</h1>
          <p className="text-gray-600">This feature is under development.</p>
        </div>;
    }

    return <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900">Access Denied</h1>
      <p className="text-gray-600">You don't have permission to access this section.</p>
    </div>;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        user={user}
        onLogin={() => setShowLoginModal(true)}
        onLogout={handleLogout}
      />

      <div className="flex">
        {user && (
          <Sidebar
            user={user}
            currentView={currentView}
            onViewChange={setCurrentView}
          />
        )}
        
        <div className="flex-1">
          {renderContent()}
        </div>
      </div>

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={handleLogin}
      />
    </div>
  );
}

export default App;