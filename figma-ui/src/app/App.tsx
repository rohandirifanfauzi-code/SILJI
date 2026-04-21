import { useState } from 'react';
import { Login } from './components/login';
import { AdminDashboard } from './components/admin-dashboard';
import { TechnicianDashboard } from './components/technician-dashboard';
import { CustomerDashboard } from './components/customer-dashboard';
import { ManagementDashboard } from './components/management-dashboard';

export type UserRole = 'admin' | 'technician' | 'customer' | 'management';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <>
      {currentUser.role === 'admin' && (
        <AdminDashboard user={currentUser} onLogout={handleLogout} />
      )}
      {currentUser.role === 'technician' && (
        <TechnicianDashboard user={currentUser} onLogout={handleLogout} />
      )}
      {currentUser.role === 'customer' && (
        <CustomerDashboard user={currentUser} onLogout={handleLogout} />
      )}
      {currentUser.role === 'management' && (
        <ManagementDashboard user={currentUser} onLogout={handleLogout} />
      )}
    </>
  );
}

export default App;
