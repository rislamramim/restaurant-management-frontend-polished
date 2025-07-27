// import { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import axios from 'axios';

// const SingleFood = () => {
//   const { id } = useParams(); // Extract food ID from the URL
//   const [food, setFood] = useState(null);

//   useEffect(() => {
//     // Fetch food details by ID
//     const fetchFood = async () => {
//       try {
//         const response = await axios.get(`/api/foods/${id}`);
//         setFood(response.data);
//       } catch (error) {
//         console.error("Error fetching food details", error);
//       }
//     };

//     fetchFood();
//   }, [id]);

//   if (!food) return <div>Loading...</div>;

//   return (
//     <div className="p-6 bg-white rounded-lg shadow-md">
//       <img src={food.image} alt={food.name} className="w-full h-60 object-cover rounded-md" />
//       <h2 className="text-3xl font-semibold mt-4">{food.name}</h2>
//       <p className="text-gray-700 mt-2">{food.description}</p>
//       <span className="text-xl font-bold mt-4">${food.price}</span>

//       <div className="mt-6">
//         <button className="bg-blue-600 text-white py-2 px-4 rounded-md">
//           Purchase
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SingleFood;
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import Spinner from '../components/shared/Spinner';

const SingleFood = () => {
  const { id } = useParams();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFood = async () => {
      try {
        const response = await axios.get(`/api/foods/${id}`);
        setFood(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching food details", error);
        setLoading(false);
      }
    };

    fetchFood();
  }, [id]);

  if (loading) {
    return <Spinner />;
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="p-6 bg-white rounded-lg shadow-md">
      <img src={food.image} alt={food.name} className="w-full h-60 object-cover rounded-md" />
      <h2 className="text-3xl font-semibold mt-4">{food.name}</h2>
      <p className="text-gray-700 mt-2">{food.description}</p>
      <span className="text-xl font-bold mt-4">${food.price}</span>

      <div className="mt-6">
        <button className="bg-blue-600 text-white py-2 px-4 rounded-md">
          Purchase
        </button>
      </div>
    </motion.div>
  );
};

export default SingleFood;

