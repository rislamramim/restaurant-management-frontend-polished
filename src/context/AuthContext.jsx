import React from 'react';
import { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { auth } from '../firebase/firebase.config';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Google Provider
  const googleProvider = new GoogleAuthProvider();

  // GitHub Provider  
  const githubProvider = new GithubAuthProvider();

  // Register with Email/Password
  const register = async (email, password, name, photoURL) => {
    setLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);

      // Update profile
      await updateProfile(result.user, {
        displayName: name,
        photoURL: photoURL
      });
      // Generate JWT token (we'll implement this later with server)
      const token = await result.user.getIdToken();
      localStorage.setItem('token', token);

      toast.success('Registration successful!');
      return result;
    } catch (error) {
      console.error('Registration error:', error);
      toast.error('Registration failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Login with Email/Password
  const login = async (email, password) => {
    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      // Generate JWT token
      const token = await result.user.getIdToken();
      localStorage.setItem('token', token);

      toast.success('Login successful!');
      return result;
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Invalid email or password');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Google Login
  const googleLogin = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);

      // Generate JWT token
      const token = await result.user.getIdToken();
      localStorage.setItem('token', token);

      toast.success('Google login successful!');
      return result;
    } catch (error) {
      console.error('Google login error:', error);
      toast.error('Google login failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // GitHub Login
  const githubLogin = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, githubProvider);

      // Generate JWT token
      const token = await result.user.getIdToken();
      localStorage.setItem('token', token);

      toast.success('GitHub login successful!');
      return result;
    } catch (error) {
      console.error('GitHub login error:', error);
      toast.error('GitHub login failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      localStorage.removeItem('token');
      toast.success('Logout successful!');
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Logout failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Monitor auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        // Get fresh token
        const token = await currentUser.getIdToken();
        localStorage.setItem('token', token);
      } else {
        localStorage.removeItem('token');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const authInfo = {
    user,
    loading,
    register,
    login,
    googleLogin,
    githubLogin,
    logout
  };

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
};
