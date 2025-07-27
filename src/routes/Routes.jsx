// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import Home from '../pages/Home';
// import AllFoods from '../pages/AllFoods';
// import SingleFood from '../pages/SingleFood';
// import FoodPurchase from '../pages/FoodPurchase';
// import AddFood from '../pages/AddFood';
// import MyFoods from '../pages/MyFoods';
// import MyOrders from '../pages/MyOrders';
// import Gallery from '../pages/Gallery';
// import Login from '../components/auth/Login';
// import Register from '../components/auth/Register';
// import PrivateRoute from './PrivateRoute'; // PrivateRoute component for protected routes
// import Navbar from '../components/shared/Navbar';
// import Footer from '../components/shared/Footer';

// const RoutesSetup = () => {
//   return (
//     <Router>
//       <Navbar />
//       <div className="container mx-auto mt-6">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/all-foods" element={<AllFoods />} />
//           <Route path="/food/:id" element={<SingleFood />} />
//           <Route path="/purchase/:id" element={<PrivateRoute><FoodPurchase /></PrivateRoute>} />
//           <Route path="/add-food" element={<PrivateRoute><AddFood /></PrivateRoute>} />
//           <Route path="/my-foods" element={<PrivateRoute><MyFoods /></PrivateRoute>} />
//           <Route path="/my-orders" element={<PrivateRoute><MyOrders /></PrivateRoute>} />
//           <Route path="/gallery" element={<Gallery />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//         </Routes>
//       </div>
//       <Footer />
//     </Router>
//   );
// };

// export default RoutesSetup;
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from '../pages/Home';
import AllFoods from '../pages/AllFoods';
import SingleFood from '../pages/SingleFood';
import FoodPurchase from '../pages/FoodPurchase';
import AddFood from '../pages/AddFood';
import MyFoods from '../pages/MyFoods';
import MyOrders from '../pages/MyOrders';
import Gallery from '../pages/Gallery';
import Login from '../components/auth/Login';
import Register from '../components/auth/Register';
import PrivateRoute from './PrivateRoute'; // PrivateRoute component for protected routes
import Navbar from '../components/shared/Navbar';
import Footer from '../components/shared/Footer';

const RoutesSetup = () => {
  return (
    <Router>
      <Navbar />
      <div className="container mx-auto mt-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/all-foods" element={<AllFoods />} />
          <Route path="/food/:id" element={<SingleFood />} />
          <Route path="/purchase/:id" element={<PrivateRoute><FoodPurchase /></PrivateRoute>} />
          <Route path="/add-food" element={<PrivateRoute><AddFood /></PrivateRoute>} />
          <Route path="/my-foods" element={<PrivateRoute><MyFoods /></PrivateRoute>} />
          <Route path="/my-orders" element={<PrivateRoute><MyOrders /></PrivateRoute>} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
};

export default RoutesSetup;

