// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import axios from 'axios';
// import toast from 'react-hot-toast';

// // Import components
// import AllFoodsHeader from '../components/allfoods/AllFoodsHeader';
// import SearchBar from '../components/allfoods/SearchBar';
// import ResultsCount from '../components/allfoods/ResultsCount';
// import FoodGrid from '../components/allfoods/FoodGrid';
// import NoFoodsFound from '../components/allfoods/NoFoodsFound';

// const AllFoods = () => {
//   // State management
//   const [foods, setFoods] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filteredFoods, setFilteredFoods] = useState([]);

//   // Animation variants
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         duration: 0.6,
//         staggerChildren: 0.1
//       }
//     }
//   };

//   // Fetch foods from server
//   useEffect(() => {
//     const fetchFoods = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get('https://restaurant-management-server-tan.vercel.app/foods');
        
//         if (response.data.success) {
//           setFoods(response.data.data);
//           setFilteredFoods(response.data.data);
//         }
//       } catch (error) {
//         console.error('Failed to fetch foods:', error);
//         toast.error('Failed to load foods');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchFoods();
//   }, []);

//   // Search functionality
//   useEffect(() => {
//     if (searchTerm.trim() === '') {
//       setFilteredFoods(foods);
//     } else {
//       const filtered = foods.filter(food =>
//         food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         food.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         food.description.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//       setFilteredFoods(filtered);
//     }
//   }, [searchTerm, foods]);

//   // Loading state with animation
//   if (loading) {
//     return (
//       <motion.div 
//         className="min-h-screen bg-gradient-to-br from-base-100 to-base-200 flex items-center justify-center"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.5 }}
//       >
//         <div className="text-center">
//           <motion.div
//             animate={{ rotate: 360 }}
//             transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
//           >
//             <span className="loading loading-spinner loading-lg text-primary"></span>
//           </motion.div>
//           <motion.p 
//             className="mt-4 text-lg"
//             animate={{ opacity: [0.5, 1, 0.5] }}
//             transition={{ duration: 2, repeat: Infinity }}
//           >
//             Loading delicious foods...
//           </motion.p>
          
//           {/* Loading Animation Dots */}
//           <motion.div 
//             className="flex justify-center mt-4 space-x-2"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.5 }}
//           >
//             {[...Array(3)].map((_, i) => (
//               <motion.div
//                 key={i}
//                 className="w-3 h-3 bg-primary rounded-full"
//                 animate={{ 
//                   scale: [1, 1.2, 1],
//                   opacity: [0.5, 1, 0.5]
//                 }}
//                 transition={{ 
//                   duration: 1.5,
//                   repeat: Infinity,
//                   delay: i * 0.2
//                 }}
//               />
//             ))}
//           </motion.div>
//         </div>
//       </motion.div>
//     );
//   }

//   // Main render
//   return (
//     <motion.div 
//       className="min-h-screen bg-gradient-to-br from-base-100 to-base-200"
//       initial="hidden"
//       animate="visible"
//       variants={containerVariants}
//     >
//       <div className="container mx-auto px-4 py-8">
//         <AllFoodsHeader />
        
//         <SearchBar 
//           searchTerm={searchTerm}
//           setSearchTerm={setSearchTerm}
//         />
        
//         <ResultsCount 
//           filteredFoods={filteredFoods}
//           totalFoods={foods.length}
//           searchTerm={searchTerm}
//         />
        
//         {filteredFoods.length > 0 ? (
//           <FoodGrid filteredFoods={filteredFoods} />
//         ) : (
//           <NoFoodsFound 
//             searchTerm={searchTerm}
//             setSearchTerm={setSearchTerm}
//           />
//         )}
//       </div>
//     </motion.div>
//   );
// };

// export default AllFoods;


import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useSearchParams } from 'react-router-dom';

// Import components
import AllFoodsHeader from '../components/allfoods/AllFoodsHeader';
import SearchBar from '../components/allfoods/SearchBar';
import SortSelect from '../components/allfoods/SortSelect';
import ResultsCount from '../components/allfoods/ResultsCount';
import FoodGrid from '../components/allfoods/FoodGrid';
import NoFoodsFound from '../components/allfoods/NoFoodsFound';
import Loader from '../components/Loader';

const AllFoods = () => {
  // State management
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [filteredFoods, setFilteredFoods] = useState([]);
  
  // URL params for persistence
  const [searchParams, setSearchParams] = useSearchParams();

  // Initialize from URL params
  useEffect(() => {
    const urlSearch = searchParams.get('search') || '';
    const urlSort = searchParams.get('sort') || '';
    setSearchTerm(urlSearch);
    setSortBy(urlSort);
  }, [searchParams]);

  // Update URL when search/sort changes
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchTerm) params.set('search', searchTerm);
    if (sortBy) params.set('sort', sortBy);
    setSearchParams(params);
  }, [searchTerm, sortBy, setSearchParams]);

  // Fetch foods from server
  useEffect(() => {
    const fetchFoods = async () => {
      try {
        setLoading(true);
        const baseURL = import.meta.env.VITE_API_BASE || 'https://restaurant-management-server-tan.vercel.app';
        
        // Build query params
        const params = new URLSearchParams();
        if (searchTerm) params.set('search', searchTerm);
        if (sortBy) params.set('sort', sortBy);
        
        const response = await axios.get(`${baseURL}/foods?${params.toString()}`);
        
        if (response.data.success) {
          setFoods(response.data.data);
          setFilteredFoods(response.data.data);
        }
      } catch (error) {
        console.error('Failed to fetch foods:', error);
        toast.error('Failed to load foods');
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, [searchTerm, sortBy]);

  // Client-side filtering (backup if server doesn't support search)
  useEffect(() => {
    let filtered = [...foods];
    
    // Search filter
    if (searchTerm.trim()) {
      filtered = filtered.filter(food =>
        food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        food.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        food.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Sort filter
    if (sortBy) {
      filtered.sort((a, b) => {
        switch (sortBy) {
          case 'price_asc':
            return a.price - b.price;
          case 'price_desc':
            return b.price - a.price;
          case 'name_asc':
            return a.name.localeCompare(b.name);
          case 'name_desc':
            return b.name.localeCompare(a.name);
          default:
            return 0;
        }
      });
    }
    
    setFilteredFoods(filtered);
  }, [foods, searchTerm, sortBy]);

  // Loading state
  if (loading) {
    return <Loader message="Loading delicious foods..." />;
  }

  // Main render
  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto px-4 py-8">
        <AllFoodsHeader />
        
        {/* Search and Sort Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-center">
          <SearchBar 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
          <SortSelect 
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </div>
        
        <ResultsCount 
          filteredFoods={filteredFoods}
          totalFoods={foods.length}
          searchTerm={searchTerm}
        />
        
        {filteredFoods.length > 0 ? (
          <FoodGrid filteredFoods={filteredFoods} />
        ) : (
          <NoFoodsFound 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
        )}
      </div>
    </div>
  );
};

export default AllFoods;
