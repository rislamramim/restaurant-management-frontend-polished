// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import FoodCard from '../components/foods/FoodCard';
// import SearchBar from '../components/foods/SearchBar';

// const AllFoods = () => {
//   const [foods, setFoods] = useState([]);
//   const [searchQuery, setSearchQuery] = useState('');

//   useEffect(() => {
//     // Fetch all foods from the server
//     const fetchFoods = async () => {
//       try {
//         const response = await axios.get('/api/foods'); // Change to your API endpoint
//         setFoods(response.data);
//       } catch (error) {
//         console.error("Error fetching foods", error);
//       }
//     };

//     fetchFoods();
//   }, []);

//   const filteredFoods = foods.filter(food =>
//     food.name.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div>
//       <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
//         {filteredFoods.map(food => (
//           <FoodCard key={food._id} food={food} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AllFoods;
import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import FoodCard from '../components/foods/FoodCard';
import SearchBar from '../components/foods/SearchBar';
import Spinner from '../components/shared/Spinner';

const AllFoods = () => {
  const [foods, setFoods] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await axios.get('/api/foods');
        setFoods(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching foods", error);
        setLoading(false);
      }
    };

    fetchFoods();
  }, []);

  if (loading) {
    return <Spinner />;
  }

  const filteredFoods = foods.filter(food =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {filteredFoods.map(food => (
          <FoodCard key={food._id} food={food} />
        ))}
      </div>
    </motion.div>
  );
};

export default AllFoods;

