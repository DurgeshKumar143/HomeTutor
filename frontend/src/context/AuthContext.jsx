import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  
  const [token, setToken] = useState(() => {
    return localStorage.getItem('token') || null;
  });

  const [toasts, setToasts] = useState([]);

  const login = (newToken, newUser) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const logout = async () => {
    try {
      await fetch(`${API_URL}/auth/logout`, { method: 'POST' });
    } catch (err) {
      console.error('Logout error:', err);
    }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto-remove toast after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <AuthContext.Provider value={{ user, token, toasts, login, logout, showToast, removeToast }}>
      {children}
      {/* Dynamic Toast Renderer */}
      <div className="toast-container-custom">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="toast-custom"
            style={{
              borderLeft: `4px solid ${
                t.type === 'success'
                  ? 'var(--success-color)'
                  : t.type === 'error'
                  ? 'var(--danger-color)'
                  : 'var(--warning-color)'
              }`,
              opacity: 1,
              transition: 'opacity 0.3s ease'
            }}
            onClick={() => removeToast(t.id)}
          >
            <span>{t.type === 'success' ? '✅' : t.type === 'error' ? '❌' : '⚠️'}</span>
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export const API_URL = 'http://localhost:5000/api';

// Intercept standard window.fetch to automatically include credentials (cookies) for all API requests
const originalFetch = window.fetch;
window.fetch = async (url, options = {}) => {
  if (typeof url === 'string' && url.startsWith(API_URL)) {
    options.credentials = 'include';
  }
  return originalFetch(url, options);
};
