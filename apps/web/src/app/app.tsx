import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AuthProvider } from './contexts/AuthContext';

// Pages
import { LoginPage } from './pages/auth/LoginPage';
import { UsersPage } from './pages/auth/UsersPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { BuildingsPage } from './pages/property/BuildingsPage';
import { PropietariosPage } from './pages/people/PropietariosPage';
import { InquilinosPage } from './pages/people/InquilinosPage';
import { ExpensasPage } from './pages/billing/ExpensasPage';
import { OrdenesTrabajoPage } from './pages/work-orders/OrdenesTrabajoPage';
import { ConsortiumsPage } from './pages/property/ConsortiumsPage';

export function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-secondary-50">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />

            {/* Protected Routes */}
            <Route path="/" element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            } />

            <Route path="/dashboard" element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            } />

            <Route path="/users" element={
              <ProtectedRoute roles={['SUPERADMIN', 'ADMIN']}>
                <UsersPage />
              </ProtectedRoute>
            } />

            <Route path="/consortiums" element={
              <ProtectedRoute roles={['SUPERADMIN', 'ADMIN']}>
                <ConsortiumsPage />
              </ProtectedRoute>
            } />

            <Route path="/buildings" element={
              <ProtectedRoute>
                <BuildingsPage />
              </ProtectedRoute>
            } />

            <Route path="/units" element={
              <ProtectedRoute>
                <div>Units Page - Coming Soon</div>
              </ProtectedRoute>
            } />

            <Route path="/propietarios" element={
              <ProtectedRoute>
                <PropietariosPage />
              </ProtectedRoute>
            } />

            <Route path="/inquilinos" element={
              <ProtectedRoute>
                <InquilinosPage />
              </ProtectedRoute>
            } />

            <Route path="/expensas" element={
              <ProtectedRoute>
                <ExpensasPage />
              </ProtectedRoute>
            } />

            <Route path="/ordenes-trabajo" element={
              <ProtectedRoute>
                <OrdenesTrabajoPage />
              </ProtectedRoute>
            } />

            <Route path="/notifications" element={
              <ProtectedRoute>
                <div>Notifications Page - Coming Soon</div>
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
