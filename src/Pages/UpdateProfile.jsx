// import React, { useState, useEffect } from 'react';
// import { FaUser, FaEnvelope, FaImage, FaSave, FaEdit } from 'react-icons/fa';
// import axios from 'axios';
// import toast from 'react-hot-toast';
// import { useAuth } from '../context/AuthContext';

// const UpdateProfile = () => {
//   const { user, updateUserProfile } = useAuth();
//   const [loading, setLoading] = useState(false);
//   const [formData, setFormData] = useState({
//     name: '',
//     photoURL: '',
//     bio: '',
//     phone: '',
//     address: ''
//   });

//   useEffect(() => {
//     if (user) {
//       setFormData({
//         name: user.name || '',
//         photoURL: user.photoURL || '',
//         bio: user.bio || '',
//         phone: user.phone || '',
//         address: user.address || ''
//       });
//     }
//   }, [user]);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.name.trim()) {
//       toast.error('Name is required');
//       return;
//     }

//     try {
//       setLoading(true);
//       const token = localStorage.getItem('serverToken');

//       const response = await axios.put(
//         'http://localhost:5000/auth/update-profile',
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'application/json'
//           }
//         }
//       );

//       if (response.data.success) {
//         await updateUserProfile(formData);
//         // Update form data with new values
//         setFormData(prev => ({
//           ...prev,
//           ...formData
//         }));
//         toast.success('Profile updated successfully!');
//       } else {
//         toast.error(response.data.message || 'Failed to update profile');
//       }
//     } catch (error) {
//       console.error('Profile update error:', error);
//       toast.error('Failed to update profile');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-base-100">
//       <div className="container mx-auto px-4 py-8">
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
//             <FaEdit />
//             Update Profile
//           </h1>
//           <p className="text-lg text-base-content/70">
//             Update your personal information and preferences
//           </p>
//         </div>

//         <div className="max-w-2xl mx-auto">
//           <div className="card bg-base-200 shadow-xl">
//             <div className="card-body">
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 {/* Profile Photo */}
//                 <div className="text-center mb-6">
//                   <div className="avatar">
//                     <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
//                       <img
//                         src={formData.photoURL || user?.photoURL}
//                         alt="Profile"
//                         onError={(e) => {
//                           e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name || 'User')}&background=FF6B35&color=fff`;
//                         }}
//                       />
//                     </div>
//                   </div>
//                 </div>

//                 {/* Name */}
//                 <div className="form-control">
//                   <label className="label">
//                     <span className="label-text font-semibold flex items-center gap-2">
//                       <FaUser className="text-primary" />
//                       Full Name *
//                     </span>
//                   </label>
//                   <input
//                     type="text"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleInputChange}
//                     placeholder="Enter your full name"
//                     className="input input-bordered w-full"
//                     required
//                   />
//                 </div>

//                 {/* Email (Read-only) */}
//                 <div className="form-control">
//                   <label className="label">
//                     <span className="label-text font-semibold flex items-center gap-2">
//                       <FaEnvelope className="text-primary" />
//                       Email Address
//                     </span>
//                   </label>
//                   <input
//                     type="email"
//                     value={user?.email || ''}
//                     className="input input-bordered w-full"
//                     disabled
//                   />
//                   <label className="label">
//                     <span className="label-text-alt text-base-content/60">
//                       Email cannot be changed
//                     </span>
//                   </label>
//                 </div>

//                 {/* Photo URL */}
//                 <div className="form-control">
//                   <label className="label">
//                     <span className="label-text font-semibold flex items-center gap-2">
//                       <FaImage className="text-primary" />
//                       Profile Photo URL
//                     </span>
//                   </label>
//                   <input
//                     type="url"
//                     name="photoURL"
//                     value={formData.photoURL}
//                     onChange={handleInputChange}
//                     placeholder="https://example.com/your-photo.jpg"
//                     className="input input-bordered w-full"
//                   />
//                 </div>

//                 {/* Bio */}
//                 <div className="form-control">
//                   <label className="label">
//                     <span className="label-text font-semibold">
//                       Bio
//                     </span>
//                   </label>
//                   <textarea
//                     name="bio"
//                     value={formData.bio}
//                     onChange={handleInputChange}
//                     placeholder="Tell us about yourself..."
//                     className="textarea textarea-bordered h-24 resize-none"
//                   />
//                 </div>

//                 {/* Phone */}
//                 <div className="form-control">
//                   <label className="label">
//                     <span className="label-text font-semibold">
//                       Phone Number
//                     </span>
//                   </label>
//                   <input
//                     type="tel"
//                     name="phone"
//                     value={formData.phone}
//                     onChange={handleInputChange}
//                     placeholder="Enter your phone number"
//                     className="input input-bordered w-full"
//                   />
//                 </div>

//                 {/* Address */}
//                 <div className="form-control">
//                   <label className="label">
//                     <span className="label-text font-semibold">
//                       Address
//                     </span>
//                   </label>
//                   <textarea
//                     name="address"
//                     value={formData.address}
//                     onChange={handleInputChange}
//                     placeholder="Enter your address"
//                     className="textarea textarea-bordered h-20 resize-none"
//                   />
//                 </div>

//                 {/* User Role Display */}
//                 <div className="bg-base-100 p-4 rounded-lg">
//                   <h3 className="font-semibold mb-2">Account Information:</h3>
//                   <div className="flex justify-between items-center">
//                     <span>Role:</span>
//                     <span className={`badge ${user?.role === 'admin' ? 'badge-error' : 'badge-primary'}`}>
//                       {user?.role || 'user'}
//                     </span>
//                   </div>
//                 </div>

//                 {/* Submit Button */}
//                 <div className="form-control pt-6">
//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="btn btn-primary btn-lg"
//                   >
//                     {loading ? (
//                       <>
//                         <span className="loading loading-spinner loading-sm"></span>
//                         Updating...
//                       </>
//                     ) : (
//                       <>
//                         <FaSave className="mr-2" />
//                         Update Profile
//                       </>
//                     )}
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UpdateProfile;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaImage, FaSave, FaEdit, FaArrowLeft } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const UpdateProfile = () => {
  const { user, updateUserProfile } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    photoURL: '',
    bio: '',
    phone: '',
    address: ''
  });

  // Load user data when component mounts or user changes
  useEffect(() => {
    console.log('UpdateProfile: Loading user data:', user);
    
    if (user) {
      setFormData({
        name: user.name || '',
        photoURL: user.photoURL || '',
        bio: user.bio || '',
        phone: user.phone || '',
        address: user.address || ''
      });
    }
  }, [user]);

  // Fetch fresh user data from server
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem('serverToken');
        if (!token) return;

        const response = await axios.get('http://localhost:5000/auth/me', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.data.success) {
          const serverUser = response.data.user;
          console.log('Fresh user data from server:', serverUser);
          
          setFormData({
            name: serverUser.name || '',
            photoURL: serverUser.photoURL || '',
            bio: serverUser.bio || '',
            phone: serverUser.phone || '',
            address: serverUser.address || ''
          });
        }
      } catch (error) {
        console.error('Failed to fetch user profile:', error);
      }
    };

    if (user) {
      fetchUserProfile();
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast.error('Name is required');
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem('serverToken');
      
      if (!token) {
        toast.error('Authentication required. Please login again.');
        navigate('/login');
        return;
      }
      
      console.log('Updating profile with data:', formData);
      
      const response = await axios.put(
        'http://localhost:5000/auth/update-profile',
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        console.log('Profile updated successfully:', response.data);
        
        // Update AuthContext user data
        const updatedUserData = {
          ...user,
          ...formData
        };
        
        await updateUserProfile(updatedUserData);
        
        // Update form data to reflect changes
        setFormData(prev => ({
          ...prev,
          ...formData
        }));
        
        toast.success('Profile updated successfully!');
        
        // Optional: Navigate back to previous page
        // navigate(-1);
      } else {
        toast.error(response.data.message || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Profile update error:', error);
      const errorMessage = error.response?.data?.message || 'Failed to update profile';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Authentication Required</h2>
          <p className="mb-4">Please login to update your profile</p>
          <button 
            onClick={() => navigate('/login')}
            className="btn btn-primary"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <button
              onClick={() => navigate(-1)}
              className="btn btn-ghost btn-circle"
            >
              <FaArrowLeft className="text-xl" />
            </button>
            <h1 className="text-4xl font-bold text-primary flex items-center gap-3">
              <FaEdit />
              Update Profile
            </h1>
          </div>
          <p className="text-lg text-base-content/70">
            Update your personal information and preferences
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Profile Photo Preview */}
                <div className="text-center mb-6">
                  <div className="avatar">
                    <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                      <img
                        src={formData.photoURL || user?.photoURL}
                        alt="Profile"
                        onError={(e) => {
                          e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name || user?.name || 'User')}&background=FF6B35&color=fff`;
                        }}
                      />
                    </div>
                  </div>
                  <p className="text-sm text-base-content/60 mt-2">
                    Current Profile Photo
                  </p>
                </div>

                {/* Name */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold flex items-center gap-2">
                      <FaUser className="text-primary" />
                      Full Name *
                    </span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className="input input-bordered w-full"
                    required
                  />
                </div>

                {/* Email (Read-only) */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold flex items-center gap-2">
                      <FaEnvelope className="text-primary" />
                      Email Address
                    </span>
                  </label>
                  <input
                    type="email"
                    value={user?.email || ''}
                    className="input input-bordered w-full bg-base-300"
                    disabled
                  />
                  <label className="label">
                    <span className="label-text-alt text-base-content/60">
                      Email cannot be changed
                    </span>
                  </label>
                </div>

                {/* Photo URL */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold flex items-center gap-2">
                      <FaImage className="text-primary" />
                      Profile Photo URL
                    </span>
                  </label>
                  <input
                    type="url"
                    name="photoURL"
                    value={formData.photoURL}
                    onChange={handleInputChange}
                    placeholder="https://example.com/your-photo.jpg"
                    className="input input-bordered w-full"
                  />
                </div>

                {/* Bio */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      Bio
                    </span>
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    placeholder="Tell us about yourself..."
                    className="textarea textarea-bordered h-24 resize-none"
                  />
                </div>

                {/* Phone */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      Phone Number
                    </span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className="input input-bordered w-full"
                  />
                </div>

                {/* Address */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">
                      Address
                    </span>
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Enter your address"
                    className="textarea textarea-bordered h-20 resize-none"
                  />
                </div>

                {/* User Role Display */}
                <div className="bg-base-100 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">Account Information:</h3>
                  <div className="flex justify-between items-center">
                    <span>Role:</span>
                    <span className={`badge ${user?.role === 'admin' ? 'badge-error' : 'badge-primary'}`}>
                      {user?.role || 'user'}
                    </span>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="form-control pt-6">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary btn-lg"
                  >
                    {loading ? (
                      <>
                        <span className="loading loading-spinner loading-sm"></span>
                        Updating...
                      </>
                    ) : (
                      <>
                        <FaSave className="mr-2" />
                        Update Profile
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateProfile;
