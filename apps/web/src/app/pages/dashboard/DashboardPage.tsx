import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export const DashboardPage: React.FC = () => {
  const { user, logout } = useAuth();

  const menuItems = [
    {
      title: 'Usuarios',
      description: 'Gestión de usuarios del sistema',
      link: '/users',
      icon: '👤',
      roles: ['SUPERADMIN', 'ADMIN']
    },
    {
      title: 'Consorcios',
      description: 'Gestión de consorcios',
      link: '/consortiums',
      icon: '🏢',
      roles: ['SUPERADMIN', 'ADMIN']
    },
    {
      title: 'Edificios',
      description: 'Gestión de edificios',
      link: '/buildings',
      icon: '🏢',
      roles: ['SUPERADMIN', 'ADMIN', 'OWNER']
    },
    {
      title: 'Unidades',
      description: 'Gestión de unidades',
      link: '/units',
      icon: '🏠',
      roles: ['SUPERADMIN', 'ADMIN', 'OWNER']
    },
    {
      title: 'Propietarios',
      description: 'Gestión de propietarios',
      link: '/propietarios',
      icon: '👤',
      roles: ['SUPERADMIN', 'ADMIN', 'OWNER']
    },
    {
      title: 'Inquilinos',
      description: 'Gestión de inquilinos',
      link: '/inquilinos',
      icon: '👥',
      roles: ['SUPERADMIN', 'ADMIN', 'OWNER']
    },
    {
      title: 'Expensas',
      description: 'Liquidación y gestión de expensas',
      link: '/expensas',
      icon: '💰',
      roles: ['SUPERADMIN', 'ADMIN', 'OWNER', 'TENANT']
    },
    {
      title: 'Órdenes de Trabajo',
      description: 'Gestión de mantenimiento y reparaciones',
      link: '/ordenes-trabajo',
      icon: '🔧',
      roles: ['SUPERADMIN', 'ADMIN', 'OWNER', 'TENANT', 'EMPLOYEE', 'PROVIDER']
    },
    {
      title: 'Notificaciones',
      description: 'Gestión de comunicaciones',
      link: '/notifications',
      icon: '📢',
      roles: ['SUPERADMIN', 'ADMIN', 'OWNER']
    }
  ];

  const filteredMenuItems = menuItems.filter(item => 
    !item.roles || item.roles.includes(user?.role || '')
  );

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-secondary-900">
                Dashboard
              </h1>
              <p className="text-secondary-600">
                Bienvenido, {user?.email}
              </p>
            </div>
            <button
              onClick={logout}
              className="btn btn-secondary"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMenuItems.map((item, index) => (
              <Link
                key={index}
                to={item.link}
                className="card p-6 hover:shadow-lg transition-shadow duration-200"
              >
                <div className="flex items-center">
                  <div className="text-4xl mr-4">{item.icon}</div>
                  <div>
                    <h3 className="text-lg font-medium text-secondary-900">
                      {item.title}
                    </h3>
                    <p className="text-secondary-600 text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Stats Cards */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="card p-6">
              <div className="text-2xl font-bold text-primary-600">24</div>
              <div className="text-secondary-600">Unidades</div>
            </div>
            <div className="card p-6">
              <div className="text-2xl font-bold text-green-600">18</div>
              <div className="text-secondary-600">Expensas al día</div>
            </div>
            <div className="card p-6">
              <div className="text-2xl font-bold text-yellow-600">3</div>
              <div className="text-secondary-600">Órdenes pendientes</div>
            </div>
            <div className="card p-6">
              <div className="text-2xl font-bold text-blue-600">$125,000</div>
              <div className="text-secondary-600">Fondo de reserva</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
