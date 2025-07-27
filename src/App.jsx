<<<<<<< HEAD
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
=======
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
>>>>>>> faea942a8d9e1ca1c49dca9503ec8725d8f4b259
