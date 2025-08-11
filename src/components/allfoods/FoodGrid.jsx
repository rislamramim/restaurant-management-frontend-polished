// import React from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import FoodCard from './FoodCard';

// const FoodGrid = ({ filteredFoods }) => {
//   return (
//     <AnimatePresence>
//       <motion.div 
//         className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
//         layout
//       >
//         <AnimatePresence>
//           {filteredFoods.map((food, index) => (
//             <FoodCard
//               key={food._id}
//               food={food}
//               index={index}
//             />
//           ))}
//         </AnimatePresence>
//       </motion.div>
//     </AnimatePresence>
//   );
// };

// export default FoodGrid;


import React from 'react';
import FoodCard from './FoodCard';

const FoodGrid = ({ filteredFoods }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredFoods.map((food) => (
        <FoodCard
          key={food._id}
          food={food}
        />
      ))}
    </div>
  );
};

export default FoodGrid;
