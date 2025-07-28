import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../Pages/Login';
import Register from '../Pages/Register';
import MyFoods from '../Pages/MyFoods';
import AddFood from '../Pages/AddFood';
import MyOrders from '../Pages/MyOrders';
import PrivateRoute from './PrivateRoute';
import AllFoods from '../Pages/AllFoods';
import SingleFood from '../Pages/SingleFood';
import PurchaseFood from '../Pages/PurchaseFood';
import UpdateFood from '../Pages/UpdateFood';
import NotFound from '../Pages/NotFound';
import Gallery from '../Pages/Gallery';
import UpdateProfile from '../Pages/UpdateProfile';
import StatsDashboard from '../Pages/StatsDashboard';


const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/all-foods" element={<AllFoods />} />
      <Route path="/food/:id" element={<SingleFood />} />
      <Route path="/gallery" element={<Gallery />} />

      {/* Private Routes */}
      <Route
        path="/my-foods"
        element={
          <PrivateRoute>
            <MyFoods />
          </PrivateRoute>
        }
      />
      <Route
        path="/add-food"
        element={
          <PrivateRoute>
            <AddFood />
          </PrivateRoute>
        }
      />
      <Route
        path="/my-orders"
        element={
          <PrivateRoute>
            <MyOrders />
          </PrivateRoute>
        }
      />
      <Route path="/purchase/:id" element={
        <PrivateRoute>
          <PurchaseFood />
        </PrivateRoute>
      } />
      <Route path="/update-food/:id" element={
        <PrivateRoute>
          <UpdateFood />
        </PrivateRoute>
      } />
      {/* 🆕 New Routes - এই routes গুলো add করুন */}
      <Route path="/update-profile" element={
        <PrivateRoute>
          <UpdateProfile />
        </PrivateRoute>
      } />

      <Route path="/admin/dashboard" element={
        <PrivateRoute>
          <StatsDashboard />
        </PrivateRoute>
      } />
      {/* 404 Route - এটা সবার শেষে রাখুন */}
      <Route path="*" element={<NotFound />} />
    </Routes>

  );
};

export default AppRoutes;
