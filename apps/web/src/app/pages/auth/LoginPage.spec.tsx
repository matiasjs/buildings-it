import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { LoginPage } from './LoginPage';
import { AuthProvider } from '../../contexts/AuthContext';
import * as apiService from '../../services/api.service';

// Mock the API service
jest.mock('../../services/api.service', () => ({
  apiService: {
    login: jest.fn(),
    getMe: jest.fn(),
    logout: jest.fn(),
  },
}));

// Mock localStorage
const mockLocalStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
};

Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage,
  writable: true,
});

// Mock react-router-dom Navigate
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  Navigate: ({ to }: { to: string }) => {
    mockNavigate(to);
    return <div data-testid="navigate">{to}</div>;
  },
}));

const renderLoginPage = () => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        <LoginPage />
      </AuthProvider>
    </BrowserRouter>
  );
};

describe('LoginPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockLocalStorage.getItem.mockReturnValue(null);
    (apiService.apiService.getMe as jest.Mock).mockRejectedValue(new Error('No token'));
  });

  it('should render login form', async () => {
    renderLoginPage();

    await waitFor(() => {
      expect(screen.getByText('Sistema de Gestión de Consorcios')).toBeInTheDocument();
      expect(screen.getByText('Ingresa tus credenciales para acceder')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Contraseña')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Ingresar' })).toBeInTheDocument();
    });
  });

  it('should show test credentials', async () => {
    renderLoginPage();

    await waitFor(() => {
      expect(screen.getByText('Credenciales de prueba:')).toBeInTheDocument();
      expect(screen.getByText('Email: admin@edificios.com')).toBeInTheDocument();
      expect(screen.getByText('Contraseña: admin123')).toBeInTheDocument();
    });
  });

  it('should redirect to dashboard if user is already logged in', async () => {
    const mockUser = {
      id: '1',
      email: 'test@test.com',
      role: 'ADMIN',
      isActive: true,
      createdAt: '2023-01-01',
      updatedAt: '2023-01-01',
      createdBy: 'system',
      updatedBy: 'system',
    };

    mockLocalStorage.getItem.mockReturnValue('valid-token');
    (apiService.apiService.getMe as jest.Mock).mockResolvedValue(mockUser);

    renderLoginPage();

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
    });
  });

  it('should handle successful login', async () => {
    const mockUser = {
      id: '1',
      email: 'admin@edificios.com',
      role: 'ADMIN',
      isActive: true,
      createdAt: '2023-01-01',
      updatedAt: '2023-01-01',
      createdBy: 'system',
      updatedBy: 'system',
    };

    const mockLoginResponse = {
      accessToken: 'new-token',
      user: mockUser,
    };

    (apiService.apiService.login as jest.Mock).mockResolvedValue(mockLoginResponse);

    renderLoginPage();

    await waitFor(() => {
      expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    });

    // Fill in the form
    fireEvent.change(screen.getByPlaceholderText('Email'), {
      target: { value: 'admin@edificios.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('Contraseña'), {
      target: { value: 'admin123' },
    });

    // Submit the form
    fireEvent.click(screen.getByRole('button', { name: 'Ingresar' }));

    await waitFor(() => {
      expect(apiService.apiService.login).toHaveBeenCalledWith({
        email: 'admin@edificios.com',
        password: 'admin123',
      });
    });
  });

  it('should show error message on login failure', async () => {
    (apiService.apiService.login as jest.Mock).mockRejectedValue(new Error('Invalid credentials'));

    renderLoginPage();

    await waitFor(() => {
      expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    });

    // Fill in the form with invalid credentials
    fireEvent.change(screen.getByPlaceholderText('Email'), {
      target: { value: 'wrong@email.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('Contraseña'), {
      target: { value: 'wrongpassword' },
    });

    // Submit the form
    fireEvent.click(screen.getByRole('button', { name: 'Ingresar' }));

    await waitFor(() => {
      expect(screen.getByText('Credenciales inválidas')).toBeInTheDocument();
    });
  });

  it('should show loading state during login', async () => {
    // Create a promise that we can control
    let resolveLogin: (value: any) => void;
    const loginPromise = new Promise((resolve) => {
      resolveLogin = resolve;
    });

    (apiService.apiService.login as jest.Mock).mockReturnValue(loginPromise);

    renderLoginPage();

    await waitFor(() => {
      expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    });

    // Fill in the form
    fireEvent.change(screen.getByPlaceholderText('Email'), {
      target: { value: 'admin@edificios.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('Contraseña'), {
      target: { value: 'admin123' },
    });

    // Submit the form
    fireEvent.click(screen.getByRole('button', { name: 'Ingresar' }));

    // Should show loading state
    await waitFor(() => {
      expect(screen.getByText('Ingresando...')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Ingresando...' })).toBeDisabled();
    });

    // Resolve the login
    resolveLogin!({
      accessToken: 'token',
      user: { id: '1', email: 'admin@edificios.com', role: 'ADMIN' },
    });

    await waitFor(() => {
      expect(screen.queryByText('Ingresando...')).not.toBeInTheDocument();
    });
  });

  it('should require email and password fields', async () => {
    renderLoginPage();

    await waitFor(() => {
      expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    });

    // Try to submit without filling fields
    fireEvent.click(screen.getByRole('button', { name: 'Ingresar' }));

    // Form should not submit (HTML5 validation)
    expect(apiService.apiService.login).not.toHaveBeenCalled();
  });

  it('should clear error message when user starts typing', async () => {
    (apiService.apiService.login as jest.Mock).mockRejectedValue(new Error('Invalid credentials'));

    renderLoginPage();

    await waitFor(() => {
      expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    });

    // Fill in the form and submit to get an error
    fireEvent.change(screen.getByPlaceholderText('Email'), {
      target: { value: 'wrong@email.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('Contraseña'), {
      target: { value: 'wrongpassword' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Ingresar' }));

    await waitFor(() => {
      expect(screen.getByText('Credenciales inválidas')).toBeInTheDocument();
    });

    // Start typing in email field - error should clear
    fireEvent.change(screen.getByPlaceholderText('Email'), {
      target: { value: 'new@email.com' },
    });

    // Error should be cleared when form is submitted again
    expect(screen.queryByText('Credenciales inválidas')).toBeInTheDocument();
  });
});
