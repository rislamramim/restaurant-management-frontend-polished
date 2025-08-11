// import React, { createContext, useContext, useEffect, useState } from 'react';
// import {
//   createUserWithEmailAndPassword,
//   signInWithEmailAndPassword,
//   signInWithPopup,
//   GoogleAuthProvider,
//   GithubAuthProvider,
//   signOut,
//   onAuthStateChanged,
//   updateProfile
// } from 'firebase/auth';
// import { auth } from '../firebase/firebase.config';
// import axios from 'axios';
// import toast from 'react-hot-toast';

// const AuthContext = createContext();

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within AuthProvider');
//   }
//   return context;
// };

// // Create axios instance for API calls
// const api = axios.create({
//   baseURL: 'https://restaurant-management-server-tan.vercel.app',
//   timeout: 10000,
// });

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Providers
//   const googleProvider = new GoogleAuthProvider();
//   const githubProvider = new GithubAuthProvider();

//   // Sync Firebase user with server

//   const syncUserWithServer = async (firebaseUser) => {
//     try {
//       // console.log('=== CLIENT USER SYNC DEBUG ===');
//       // console.log('Firebase user email:', firebaseUser.email);

//       const token = await firebaseUser.getIdToken();

//       const userData = {
//         firebaseUid: firebaseUser.uid,
//         name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
//         email: firebaseUser.email,
//         photoURL: firebaseUser.photoURL
//       };

//       // console.log('Sending user data to server:', userData);

//       const response = await api.post('/auth/sync-user', userData);

//       if (response.data.success) {
//         const serverUser = response.data.user;

//         // console.log('Server response user:', serverUser);
//         // console.log('User role from server:', serverUser.role);

//         // Set user with complete server data including role
//         const userWithRole = {
//           id: serverUser.id,
//           name: serverUser.name,
//           email: serverUser.email,
//           photoURL: serverUser.photoURL,
//           role: serverUser.role, // Important: Role from server
//           permissions: serverUser.permissions
//         };

//         // console.log('Setting user with role:', userWithRole);

//         setUser(userWithRole);
//         localStorage.setItem('user', JSON.stringify(userWithRole));
//         localStorage.setItem('serverToken', response.data.token);

//         // Show welcome message with role
//         const roleMessage = userWithRole.role === 'admin' ? ' (Admin)' : '';
//         toast.success(`Welcome${roleMessage} ${userWithRole.name}!`);

//         // console.log('=== CLIENT USER SYNC SUCCESS ===');
//         return userWithRole;
//       }
//     } catch (error) {
//       console.error('=== CLIENT USER SYNC ERROR ===');
//       console.error('Failed to sync user with server:', error);

//       // Fallback to Firebase user data
//       const fallbackUser = {
//         id: firebaseUser.uid,
//         name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
//         email: firebaseUser.email,
//         photoURL: firebaseUser.photoURL,
//         role: 'user' // Default role for fallback
//       };

//       // console.log('Using fallback user:', fallbackUser);
//       setUser(fallbackUser);
//       localStorage.setItem('user', JSON.stringify(fallbackUser));

//       return fallbackUser;
//     }
//   };


//   // Register with Email/Password
//   const register = async (email, password, name, photoURL) => {
//     setLoading(true);
//     try {
//       // Firebase registration
//       const result = await createUserWithEmailAndPassword(auth, email, password);

//       // Update Firebase profile
//       await updateProfile(result.user, {
//         displayName: name,
//         photoURL: photoURL
//       });

//       // Sync with server
//       await syncUserWithServer(result.user);

//       toast.success('Registration successful!');
//       return result;
//     } catch (error) {
//       console.error('Registration error:', error);
//       toast.error(error.message || 'Registration failed');
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Login with Email/Password
//   const login = async (email, password) => {
//     setLoading(true);
//     try {
//       const result = await signInWithEmailAndPassword(auth, email, password);

//       // Sync with server
//       await syncUserWithServer(result.user);

//       toast.success('Login successful!');
//       return result;
//     } catch (error) {
//       console.error('Login error:', error);
//       toast.error('Invalid email or password');
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Google Login
//   const googleLogin = async () => {
//     setLoading(true);
//     try {
//       const result = await signInWithPopup(auth, googleProvider);

//       // Sync with server
//       await syncUserWithServer(result.user);

//       toast.success('Google login successful!');
//       return result;
//     } catch (error) {
//       console.error('Google login error:', error);
//       toast.error('Google login failed');
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   // GitHub Login
//   const githubLogin = async () => {
//     setLoading(true);
//     try {
//       const result = await signInWithPopup(auth, githubProvider);

//       // Sync with server
//       await syncUserWithServer(result.user);

//       toast.success('GitHub login successful!');
//       return result;
//     } catch (error) {
//       console.error('GitHub login error:', error);
//       toast.error('GitHub login failed');
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Logout
//   const logout = async () => {
//     setLoading(true);
//     try {
//       await signOut(auth);
//       setUser(null);
//       localStorage.removeItem('serverToken');
//       localStorage.removeItem('user');
//       window.location.href = '/';
//       toast.success('Logout successful!');
//     } catch (error) {
//       console.error('Logout error:', error);
//       toast.error('Logout failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Monitor Firebase auth state
//   useEffect(() => {
//     // Check localStorage for existing user data
//     const savedUser = localStorage.getItem('user');
//     const savedToken = localStorage.getItem('serverToken');

//     if (savedUser && savedToken) {
//       try {
//         const parsedUser = JSON.parse(savedUser);
//         // console.log('Loading user from localStorage:', parsedUser);
//         setUser(parsedUser);
//       } catch (error) {
//         console.error('Failed to parse saved user:', error);
//         localStorage.removeItem('user');
//         localStorage.removeItem('serverToken');
//       }
//     }

//     const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
//       if (firebaseUser) {
//         // Sync Firebase user with server
//         await syncUserWithServer(firebaseUser);
//       } else {
//         setUser(null);
//         localStorage.removeItem('serverToken');
//         localStorage.removeItem('user');
//       }
//       setLoading(false);
//     });

//     return () => unsubscribe();
//   }, []);
//   // Update user profile function
//   const updateUserProfile = async (profileData) => {
//     try {
//       const updatedUser = { ...user, ...profileData };
//       setUser(updatedUser);
//       localStorage.setItem('user', JSON.stringify(updatedUser));
//       return updatedUser;
//     } catch (error) {
//       console.error('Failed to update user profile:', error);
//       throw error;
//     }
//   };
//   const authInfo = {
//     user,
//     loading,
//     register,
//     login,
//     googleLogin,
//     githubLogin,
//     logout,
//     updateUserProfile
//   };

//   return (
//     <AuthContext.Provider value={authInfo}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

import React, { createContext, useContext, useEffect, useState } from 'react';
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
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

// axios instance with env-based baseURL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'https://restaurant-management-server-tan.vercel.app',
  timeout: 10000,
});

// If token exists in storage on first load, attach it
const savedTokenAtModuleLoad = typeof window !== 'undefined' ? localStorage.getItem('serverToken') : null;
if (savedTokenAtModuleLoad) {
  api.defaults.headers.common['Authorization'] = `Bearer ${savedTokenAtModuleLoad}`;
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const googleProvider = new GoogleAuthProvider();
  const githubProvider = new GithubAuthProvider();

  // Sync Firebase user with server and set JWT
  const syncUserWithServer = async (firebaseUser) => {
    try {
      const userData = {
        firebaseUid: firebaseUser.uid,
        name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
        email: firebaseUser.email,
        photoURL: firebaseUser.photoURL
      };

      const response = await api.post('/auth/sync-user', userData);
      if (response.data?.success) {
        const serverUser = response.data.user;
        const serverToken = response.data.token;

        const userWithRole = {
          id: serverUser.id,
          name: serverUser.name,
          email: serverUser.email,
          photoURL: serverUser.photoURL,
          role: serverUser.role,
          permissions: serverUser.permissions
        };

        setUser(userWithRole);
        localStorage.setItem('user', JSON.stringify(userWithRole));

        if (serverToken) {
          localStorage.setItem('serverToken', serverToken);
          api.defaults.headers.common['Authorization'] = `Bearer ${serverToken}`;
        }

        const roleMessage = userWithRole.role === 'admin' ? ' (Admin)' : '';
        toast.success(`Welcome${roleMessage} ${userWithRole.name}!`);
        return userWithRole;
      }
    } catch (error) {
      console.error('Failed to sync user with server:', error);

      // Fallback to Firebase user data
      const fallbackUser = {
        id: firebaseUser.uid,
        name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
        email: firebaseUser.email,
        photoURL: firebaseUser.photoURL,
        role: 'user'
      };
      setUser(fallbackUser);
      localStorage.setItem('user', JSON.stringify(fallbackUser));
      return fallbackUser;
    }
  };

  // Register
  const register = async (email, password, name, photoURL) => {
    setLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(result.user, { displayName: name, photoURL });
      await syncUserWithServer(result.user);
      toast.success('Registration successful!');
      return result;
    } catch (error) {
      console.error('Registration error:', error);
      toast.error(error.message || 'Registration failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Login
  const login = async (email, password) => {
    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      await syncUserWithServer(result.user);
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
      await syncUserWithServer(result.user);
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
      await syncUserWithServer(result.user);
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
      setUser(null);
      localStorage.removeItem('serverToken');
      localStorage.removeItem('user');
      delete api.defaults.headers.common['Authorization'];
      window.location.href = '/';
      toast.success('Logout successful!');
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Logout failed');
    } finally {
      setLoading(false);
    }
  };

  // Monitor auth state
  useEffect(() => {
    // Restore user/token from storage on initial mount
    const savedUser = localStorage.getItem('user');
    const savedToken = localStorage.getItem('serverToken');

    if (savedUser && savedToken) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        api.defaults.headers.common['Authorization'] = `Bearer ${savedToken}`;
      } catch {
        localStorage.removeItem('user');
        localStorage.removeItem('serverToken');
        delete api.defaults.headers.common['Authorization'];
      }
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        await syncUserWithServer(firebaseUser);
      } else {
        setUser(null);
        localStorage.removeItem('serverToken');
        localStorage.removeItem('user');
        delete api.defaults.headers.common['Authorization'];
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const updateUserProfile = async (profileData) => {
    try {
      const updatedUser = { ...user, ...profileData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      return updatedUser;
    } catch (error) {
      console.error('Failed to update user profile:', error);
      throw error;
    }
  };

  const authInfo = {
    user,
    loading,
    register,
    login,
    googleLogin,
    githubLogin,
    logout,
    updateUserProfile
  };

  return <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>;
};
