// import { ThemeProvider } from './contexts/ThemeContext';
// import { AuthProvider } from './contexts/AuthContext';
// import RoutesSetup from './routes/Routes';

// const App = () => {
//   return (
//     <ThemeProvider>
//       <AuthProvider>
//         <RoutesSetup />
//       </AuthProvider>
//     </ThemeProvider>
//   );
// };

// export default App;
import { useTheme } from './contexts/ThemeContext';
import { useAuth } from './contexts/AuthContext';
import RoutesSetup from './routes/Routes';

const App = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logoutUser } = useAuth();

  return (
    <div className={theme}>
      <button onClick={toggleTheme} className="theme-toggle-btn">
        Toggle Theme
      </button>
      {user && (
        <button onClick={logoutUser} className="logout-btn">
          Logout
        </button>
      )}
      <RoutesSetup />
    </div>
  );
};

export default App;
