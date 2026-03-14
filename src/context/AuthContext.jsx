import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]); // Store registered users

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedUsers = localStorage.getItem('users');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    }
    
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Check if user exists in registered users
    const existingUser = users.find(u => u.email === email && u.password === password);
    
    if (existingUser) {
      const user = { email, name: existingUser.name };
      setUser(user);
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      return true;
    }
    return false;
  };

  const signup = (name, email, password) => {
    // Check if user already exists
    const userExists = users.some(u => u.email === email);
    
    if (!userExists) {
      const newUser = { name, email, password };
      const updatedUsers = [...users, newUser];
      setUsers(updatedUsers);
      localStorage.setItem('users', JSON.stringify(updatedUsers));
      return true; // Signup successful
    }
    return false; // User already exists
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    loading,
    login,
    signup,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};