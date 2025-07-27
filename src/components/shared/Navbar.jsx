import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth'; // Custom hook for auth

const Navbar = () => {
  const { user, logout } = useAuth(); // Fetch user and logout function

  return (
    <nav className="bg-gray-800 p-4">
      <div className="flex justify-between items-center">
        <Link to="/" className="text-white text-2xl font-bold">
          Restaurant
        </Link>
        <div className="flex space-x-6">
          <Link to="/" className="text-white">Home</Link>
          <Link to="/all-foods" className="text-white">All Foods</Link>
          <Link to="/gallery" className="text-white">Gallery</Link>

          {user ? (
            <>
              <Link to="/profile" className="text-white">
                <img src={user.photoURL} alt="Profile" className="w-8 h-8 rounded-full" />
              </Link>
              <button onClick={logout} className="text-white">Logout</button>
            </>
          ) : (
            <Link to="/login" className="text-white">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
