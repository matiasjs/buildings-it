import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import { AuthProvider, useAuth } from './AuthContext';
import * as apiService from '../services/api.service';

// Mock the API service
jest.mock('../services/api.service', () => ({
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

// Test component that uses the auth context
const TestComponent = () => {
  const { user, login, logout, isLoading } = useAuth();

  return (
    <div>
      <div data-testid="loading">{isLoading ? 'Loading' : 'Not Loading'}</div>
      <div data-testid="user">{user ? user.email : 'No User'}</div>
      <button onClick={() => login('test@test.com', 'password')} data-testid="login">
        Login
      </button>
      <button onClick={logout} data-testid="logout">
        Logout
      </button>
    </div>
  );
};

describe('AuthContext', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockLocalStorage.getItem.mockReturnValue(null);
  });

  it('should provide initial state with no user', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    expect(screen.getByTestId('user')).toHaveTextContent('No User');
    expect(screen.getByTestId('loading')).toHaveTextContent('Not Loading');
  });

  it('should validate token on mount when token exists', async () => {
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

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('test@test.com');
    });

    expect(apiService.apiService.getMe).toHaveBeenCalled();
  });

  it('should remove invalid token on mount', async () => {
    mockLocalStorage.getItem.mockReturnValue('invalid-token');
    (apiService.apiService.getMe as jest.Mock).mockRejectedValue(new Error('Unauthorized'));

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('token');
    });

    expect(screen.getByTestId('user')).toHaveTextContent('No User');
  });

  it('should login successfully', async () => {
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

    const mockLoginResponse = {
      accessToken: 'new-token',
      user: mockUser,
    };

    (apiService.apiService.login as jest.Mock).mockResolvedValue(mockLoginResponse);

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    await act(async () => {
      screen.getByTestId('login').click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('test@test.com');
    });

    expect(apiService.apiService.login).toHaveBeenCalledWith({
      email: 'test@test.com',
      password: 'password',
    });
    expect(mockLocalStorage.setItem).toHaveBeenCalledWith('token', 'new-token');
  });

  it('should handle login failure', async () => {
    (apiService.apiService.login as jest.Mock).mockRejectedValue(new Error('Invalid credentials'));

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    await expect(async () => {
      await act(async () => {
        screen.getByTestId('login').click();
      });
    }).rejects.toThrow('Credenciales inválidas');

    expect(screen.getByTestId('user')).toHaveTextContent('No User');
  });

  it('should logout successfully', async () => {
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

    // Set up initial logged-in state
    mockLocalStorage.getItem.mockReturnValue('valid-token');
    (apiService.apiService.getMe as jest.Mock).mockResolvedValue(mockUser);
    (apiService.apiService.logout as jest.Mock).mockResolvedValue(undefined);

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    // Wait for initial load
    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('test@test.com');
    });

    // Logout
    await act(async () => {
      screen.getByTestId('logout').click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('No User');
    });

    expect(apiService.apiService.logout).toHaveBeenCalled();
    expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('token');
  });

  it('should logout even if API call fails', async () => {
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

    // Set up initial logged-in state
    mockLocalStorage.getItem.mockReturnValue('valid-token');
    (apiService.apiService.getMe as jest.Mock).mockResolvedValue(mockUser);
    (apiService.apiService.logout as jest.Mock).mockRejectedValue(new Error('Server error'));

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    // Wait for initial load
    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('test@test.com');
    });

    // Logout should still work even if API fails
    await act(async () => {
      screen.getByTestId('logout').click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('No User');
    });

    expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('token');
  });

  it('should throw error when useAuth is used outside AuthProvider', () => {
    // Suppress console.error for this test
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      render(<TestComponent />);
    }).toThrow('useAuth must be used within an AuthProvider');

    consoleSpy.mockRestore();
  });
});
