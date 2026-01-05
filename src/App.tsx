import { createContext, useContext, useState, type ReactNode } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Toaster } from 'sonner';
import type { UserRole } from './lib/types';

// Pages
import { Login } from './components/Login';
import { AppShell } from './components/AppShell';
import { Dashboard } from './components/pages/Dashboard';
import { MachineCatalog } from './components/pages/MachineCatalog';
import { MachineDetail } from './components/pages/MachineDetail';
import { Inquiries } from './components/pages/Inquiries';
import { Settings } from './components/pages/Settings';

// App Context
interface AppContextType {
  userRole: UserRole | null;
  setUserRole: (role: UserRole | null) => void;
  userId: string | null;
  setUserId: (id: string | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

// Protected Route Component
function ProtectedRoute({ children }: { children: ReactNode }) {
  const { userRole } = useApp();

  if (!userRole) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

// Seller-only Route Component
function SellerRoute({ children }: { children: ReactNode }) {
  const { userRole } = useApp();

  if (userRole !== 'seller') {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

export default function App() {
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  const handleLogin = (role: UserRole, id: string) => {
    setUserRole(role);
    setUserId(id);
  };

  const handleLogout = () => {
    setUserRole(null);
    setUserId(null);
  };

  return (
    <AppContext.Provider value={{ userRole, setUserRole, userId, setUserId }}>
      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route
          element={
            <ProtectedRoute>
              <AppShell onLogout={handleLogout}>
                <Outlet />
              </AppShell>
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/machines" element={<MachineCatalog />} />
          <Route path="/machines/:machineId" element={<MachineDetail />} />
          <Route path="/inquiries" element={<Inquiries />} />
          <Route path="/settings" element={<Settings />} />

          {/* Seller-only routes */}
          <Route
            path="/machines/new"
            element={
              <SellerRoute>
                <div className="p-8">Add Machine (Coming Soon)</div>
              </SellerRoute>
            }
          />
        </Route>
      </Routes>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'white',
            border: '1px solid var(--color-border)',
          },
        }}
      />
    </AppContext.Provider>
  );
}
