// import React, { useState, useEffect } from 'react';
// import { FaImages, FaSearch, FaHeart, FaEye } from 'react-icons/fa';

// const Gallery = () => {
//   const [foods, setFoods] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedCategory, setSelectedCategory] = useState('All');

//   // Fetch all foods for gallery
//   useEffect(() => {
//     const fetchFoods = async () => {
//       try {
//         const response = await axios.get('http://localhost:5000/foods');
//         if (response.data.success) {
//           setFoods(response.data.data);
//         }
//       } catch (error) {
//         console.error('Failed to fetch foods:', error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchFoods();
//   }, []);

//   const categories = ['All', ...new Set(foods.map(food => food.category))];
//   const filteredFoods = selectedCategory === 'All' 
//     ? foods 
//     : foods.filter(food => food.category === selectedCategory);

//   return (
//     <div className="min-h-screen bg-base-100">
//       <div className="container mx-auto px-4 py-8">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
//             <FaImages />
//             Food Gallery
//           </h1>
//           <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
//             Explore our delicious food collection through beautiful photography
//           </p>
//         </div>

//         {/* Category Filter */}
//         <div className="flex flex-wrap justify-center gap-2 mb-8">
//           {categories.map(category => (
//             <button
//               key={category}
//               onClick={() => setSelectedCategory(category)}
//               className={`btn btn-sm ${
//                 selectedCategory === category 
//                   ? 'btn-primary' 
//                   : 'btn-outline btn-primary'
//               }`}
//             >
//               {category}
//             </button>
//           ))}
//         </div>

//         {/* Gallery Grid */}
//         {loading ? (
//           <div className="text-center">
//             <span className="loading loading-spinner loading-lg"></span>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//             {filteredFoods.map((food) => (
//               <div key={food._id} className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
//                 <img
//                   src={food.image}
//                   alt={food.name}
//                   className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
//                   onError={(e) => {
//                     e.target.src = 'https://via.placeholder.com/300x200?text=Food+Image';
//                   }}
//                 />
                
//                 {/* Overlay */}
//                 <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
//                   <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center text-white">
//                     <h3 className="text-lg font-bold mb-2">{food.name}</h3>
//                     <p className="text-sm mb-2">{food.category}</p>
//                     <p className="text-lg font-bold">৳{food.price}</p>
//                     <div className="flex gap-2 mt-2 justify-center">
//                       <Link to={`/food/${food._id}`} className="btn btn-primary btn-sm">
//                         <FaEye className="mr-1" />
//                         View
//                       </Link>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Category Badge */}
//                 <div className="absolute top-2 left-2">
//                   <span className="badge badge-primary badge-sm">
//                     {food.category}
//                   </span>
//                 </div>

//                 {/* Price Badge */}
//                 <div className="absolute top-2 right-2">
//                   <span className="badge badge-success badge-sm">
//                     ৳{food.price}
//                   </span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Stats */}
//         <div className="text-center mt-12">
//           <div className="stats shadow">
//             <div className="stat">
//               <div className="stat-title">Total Foods</div>
//               <div className="stat-value text-primary">{foods.length}</div>
//             </div>
//             <div className="stat">
//               <div className="stat-title">Categories</div>
//               <div className="stat-value text-secondary">{categories.length - 1}</div>
//             </div>
//             <div className="stat">
//               <div className="stat-title">Showing</div>
//               <div className="stat-value text-accent">{filteredFoods.length}</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Gallery;





import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaImages, FaEye, FaHeart, FaFilter, FaTimes } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';

const Gallery = () => {
  const [foods, setFoods] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  // Fetch all foods from server
  useEffect(() => {
    const fetchFoods = async () => {
      try {
        setLoading(true);
        console.log('Fetching foods for gallery...');
        
        const response = await axios.get('http://localhost:5000/foods');
        
        if (response.data.success) {
          const foodsData = response.data.data;
          console.log('Foods loaded for gallery:', foodsData.length);
          
          setFoods(foodsData);
          setFilteredFoods(foodsData);
          toast.success(`Loaded ${foodsData.length} food images`);
        } else {
          toast.error('Failed to load gallery images');
        }
      } catch (error) {
        console.error('Failed to fetch foods for gallery:', error);
        toast.error('Failed to load gallery');
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, []);

  // Get unique categories from server data
  const categories = ['All', ...new Set(foods.map(food => food.category))];

  // Filter foods by category
  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredFoods(foods);
    } else {
      const filtered = foods.filter(food => food.category === selectedCategory);
      setFilteredFoods(filtered);
    }
  }, [selectedCategory, foods]);

  // Calculate statistics from server data
  const totalFoods = foods.length;
  const totalCategories = categories.length - 1; // Exclude 'All'
  const showingCount = filteredFoods.length;

  // Handle image modal
  const openImageModal = (food) => {
    setSelectedImage(food);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
            <FaImages />
            Food Gallery
          </h1>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            Explore our delicious food collection through beautiful photography from our community
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="stats shadow w-full mb-8">
          <div className="stat">
            <div className="stat-figure text-primary">
              <FaImages className="text-3xl" />
            </div>
            <div className="stat-title">Total Foods</div>
            <div className="stat-value text-primary">{totalFoods}</div>
            <div className="stat-desc">Available in gallery</div>
          </div>
          
          <div className="stat">
            <div className="stat-figure text-secondary">
              <FaFilter className="text-3xl" />
            </div>
            <div className="stat-title">Categories</div>
            <div className="stat-value text-secondary">{totalCategories}</div>
            <div className="stat-desc">Different food types</div>
          </div>

          <div className="stat">
            <div className="stat-figure text-accent">
              <FaEye className="text-3xl" />
            </div>
            <div className="stat-title">Showing</div>
            <div className="stat-value text-accent">{showingCount}</div>
            <div className="stat-desc">
              {selectedCategory === 'All' ? 'All foods' : `${selectedCategory} items`}
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`btn btn-sm transition-all duration-200 ${
                  selectedCategory === category 
                    ? 'btn-primary' 
                    : 'btn-outline btn-primary hover:btn-primary'
                }`}
              >
                {category}
                {category !== 'All' && (
                  <span className="badge badge-sm ml-2">
                    {foods.filter(food => food.category === category).length}
                  </span>
                )}
              </button>
            ))}
          </div>
          
          {/* Active Filter Info */}
          {selectedCategory !== 'All' && (
            <div className="text-center mt-4">
              <div className="badge badge-primary badge-lg">
                Showing {showingCount} {selectedCategory} items
                <button 
                  onClick={() => setSelectedCategory('All')}
                  className="ml-2 hover:text-error"
                >
                  <FaTimes />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="text-center py-12">
            <span className="loading loading-spinner loading-lg text-primary"></span>
            <p className="mt-4 text-lg">Loading gallery images...</p>
          </div>
        ) : filteredFoods.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredFoods.map((food) => (
              <div 
                key={food._id} 
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                onClick={() => openImageModal(food)}
              >
                {/* Food Image */}
                <div className="aspect-square overflow-hidden">
                  <img
                    src={food.image}
                    alt={food.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x300?text=Food+Image';
                    }}
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="text-lg font-bold mb-1 line-clamp-1">{food.name}</h3>
                    <p className="text-sm opacity-90 mb-2">{food.category}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-yellow-400">৳{food.price}</span>
                      <div className="flex gap-2">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            openImageModal(food);
                          }}
                          className="btn btn-circle btn-sm btn-primary"
                        >
                          <FaEye />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-2 left-2">
                  <span className="badge badge-primary badge-sm">
                    {food.category}
                  </span>
                </div>

                {/* Price Badge */}
                <div className="absolute top-2 right-2">
                  <span className="badge badge-success badge-sm font-bold">
                    ৳{food.price}
                  </span>
                </div>

                {/* Added By Badge */}
                <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="badge badge-ghost badge-xs text-white">
                    by {food.addedBy?.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // No foods found
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold mb-2">No Foods Found</h3>
            <p className="text-base-content/70 mb-4">
              No foods available in "{selectedCategory}" category
            </p>
            <button
              onClick={() => setSelectedCategory('All')}
              className="btn btn-primary"
            >
              Show All Foods
            </button>
          </div>
        )}

        {/* Call to Action */}
        {!loading && foods.length > 0 && (
          <div className="text-center mt-12">
            <div className="bg-base-200 p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Love What You See?</h3>
              <p className="text-base-content/70 mb-6">
                Explore our full menu and order your favorite dishes
              </p>
              <div className="space-x-4">
                <Link to="/all-foods" className="btn btn-primary">
                  Browse All Foods
                </Link>
                <Link to="/add-food" className="btn btn-secondary">
                  Add Your Food
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className="modal modal-open">
          <div className="modal-box max-w-4xl">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-2xl">{selectedImage.name}</h3>
                <p className="text-base-content/70">{selectedImage.category}</p>
              </div>
              <button 
                onClick={closeImageModal}
                className="btn btn-circle btn-ghost"
              >
                <FaTimes />
              </button>
            </div>
            
            <div className="mb-4">
              <img
                src={selectedImage.image}
                alt={selectedImage.name}
                className="w-full h-96 object-cover rounded-lg"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/800x400?text=Food+Image';
                }}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-base-content/60 mb-2">Description:</p>
                <p className="text-sm">{selectedImage.description}</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-base-content/60">Price:</span>
                  <span className="font-bold text-primary">৳{selectedImage.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-base-content/60">Origin:</span>
                  <span className="text-sm">{selectedImage.origin}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-base-content/60">Added by:</span>
                  <span className="text-sm">{selectedImage.addedBy?.name}</span>
                </div>
              </div>
            </div>
            
            <div className="modal-action">
              <Link 
                to={`/food/${selectedImage._id}`}
                className="btn btn-primary"
                onClick={closeImageModal}
              >
                <FaEye className="mr-2" />
                View Details
              </Link>
              <button onClick={closeImageModal} className="btn btn-ghost">
                Close
              </button>
            </div>
          </div>
          <div className="modal-backdrop" onClick={closeImageModal}></div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
