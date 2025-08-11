// import React from 'react';
// import { Link } from 'react-router-dom';
// import { FaEye, FaShoppingCart, FaStar } from 'react-icons/fa';
// import { motion } from 'framer-motion';

// const FoodCard = ({ food, index }) => {
//   const cardVariants = {
//     hidden: { 
//       opacity: 0, 
//       y: 50,
//       scale: 0.9
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: {
//         duration: 0.6,
//         ease: "easeOut"
//       }
//     },
//     hover: {
//       y: -10,
//       scale: 1.03,
//       transition: {
//         duration: 0.3,
//         ease: "easeInOut"
//       }
//     }
//   };

//   const imageVariants = {
//     hover: {
//       scale: 1.1,
//       transition: {
//         duration: 0.4
//       }
//     }
//   };

//   const buttonVariants = {
//     hover: {
//       scale: 1.05,
//       transition: {
//         duration: 0.2
//       }
//     },
//     tap: {
//       scale: 0.95
//     }
//   };

//   return (
//     <motion.div 
//       className="card bg-base-200 shadow-lg cursor-pointer overflow-hidden"
//       variants={cardVariants}
//       initial="hidden"
//       animate="visible"
//       exit="hidden"
//       whileHover="hover"
//       layout
//       transition={{ delay: index * 0.1 }}
//     >
//       {/* Animated Food Image */}
//       <motion.figure 
//         className="relative h-48 overflow-hidden"
//         whileHover="hover"
//       >
//         <motion.img
//           src={food.image}
//           alt={food.name}
//           className="w-full h-full object-cover"
//           variants={imageVariants}
//           onError={(e) => {
//             e.target.src = 'https://via.placeholder.com/300x200?text=Food+Image';
//           }}
//         />
        
//         {/* Animated Badges */}
//         <motion.div 
//           className="absolute top-2 left-2"
//           initial={{ opacity: 0, x: -20 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ delay: index * 0.1 + 0.3 }}
//         >
//           <span className="badge badge-primary badge-sm">
//             {food.category}
//           </span>
//         </motion.div>
        
//         {food.ratings > 0 && (
//           <motion.div 
//             className="absolute top-2 right-2"
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: index * 0.1 + 0.4 }}
//           >
//             <span className="badge badge-warning badge-sm flex items-center gap-1">
//               <motion.div
//                 animate={{ rotate: [0, 360] }}
//                 transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
//               >
//                 <FaStar className="w-3 h-3" />
//               </motion.div>
//               {food.ratings}
//             </span>
//           </motion.div>
//         )}

//         {/* Hover Overlay */}
//         <motion.div
//           className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0"
//           whileHover={{ opacity: 1 }}
//           transition={{ duration: 0.3 }}
//         >
//           <motion.div
//             className="text-white text-center"
//             initial={{ y: 20, opacity: 0 }}
//             whileHover={{ y: 0, opacity: 1 }}
//             transition={{ duration: 0.3 }}
//           >
//             <FaEye className="text-2xl mx-auto mb-2" />
//             <p className="text-sm">View Details</p>
//           </motion.div>
//         </motion.div>
//       </motion.figure>

//       {/* Animated Card Body */}
//       <motion.div 
//         className="card-body p-4"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: index * 0.1 + 0.2 }}
//       >
//         {/* Food Name */}
//         <motion.h2 
//           className="card-title text-lg font-bold line-clamp-1"
//           whileHover={{ color: "#FF6B35" }}
//           transition={{ duration: 0.2 }}
//         >
//           {food.name}
//         </motion.h2>

//         {/* Description */}
//         <p className="text-base-content/70 text-sm line-clamp-2 mb-2">
//           {food.description}
//         </p>

//         {/* Food Details */}
//         <div className="space-y-2 mb-4">
//           <motion.div 
//             className="flex justify-between items-center"
//             whileHover={{ x: 5 }}
//             transition={{ duration: 0.2 }}
//           >
//             <span className="text-sm text-base-content/60">Price:</span>
//             <motion.span 
//               className="font-bold text-primary text-lg"
//               animate={{ 
//                 scale: [1, 1.05, 1]
//               }}
//               transition={{ 
//                 duration: 2,
//                 repeat: Infinity,
//                 repeatDelay: 3
//               }}
//             >
//               ৳{food.price}
//             </motion.span>
//           </motion.div>
          
//           <div className="flex justify-between items-center">
//             <span className="text-sm text-base-content/60">Origin:</span>
//             <span className="text-sm font-medium">{food.origin}</span>
//           </div>

//           <div className="flex justify-between items-center">
//             <span className="text-sm text-base-content/60">Purchased:</span>
//             <motion.span 
//               className="text-sm font-medium"
//               key={food.purchaseCount}
//               animate={{ scale: [1, 1.2, 1] }}
//               transition={{ duration: 0.3 }}
//             >
//               {food.purchaseCount || 0} times
//             </motion.span>
//           </div>
//         </div>

//         {/* Added By */}
//         <div className="mb-4">
//           <p className="text-xs text-base-content/50">
//             Added by: <span className="font-medium">{food.addedBy?.name}</span>
//           </p>
//         </div>

//         {/* Animated Action Buttons */}
//         <div className="card-actions justify-between">
//           <motion.div
//             className="flex-1 mr-2"
//             variants={buttonVariants}
//             whileHover="hover"
//             whileTap="tap"
//           >
//             <Link
//               to={`/food/${food._id}`}
//               className="btn btn-outline btn-primary btn-sm w-full"
//             >
//               <FaEye className="mr-1" />
//               Details
//             </Link>
//           </motion.div>
          
//           <motion.div
//             className="flex-1"
//             variants={buttonVariants}
//             whileHover="hover"
//             whileTap="tap"
//           >
//             <Link
//               to={`/purchase/${food._id}`}
//               className="btn btn-primary btn-sm w-full"
//             >
//               <motion.div
//                 animate={{ x: [0, 3, 0] }}
//                 transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
//               >
//                 <FaShoppingCart className="mr-1" />
//               </motion.div>
//               Order
//             </Link>
//           </motion.div>
//         </div>
//       </motion.div>

//       {/* Floating Elements */}
//       <motion.div
//         className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full opacity-60"
//         animate={{ 
//           scale: [1, 1.3, 1],
//           opacity: [0.6, 1, 0.6]
//         }}
//         transition={{ 
//           duration: 2,
//           repeat: Infinity,
//           delay: index * 0.3
//         }}
//       />
//     </motion.div>
//   );
// };

// export default FoodCard;

import React from 'react';
import { Link } from 'react-router-dom';
import { FaEye, FaShoppingCart, FaStar } from 'react-icons/fa';

const FoodCard = ({ food }) => {
  return (
    <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
      {/* Food Image */}
      <figure className="h-48 overflow-hidden">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          // onError={(e) => {
          //   e.target.src = 'https://via.placeholder.com/300x200?text=Food+Image';
          // }}
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2">
          <span className="badge badge-primary badge-sm">
            {food.category}
          </span>
        </div>
        
        {food.ratings > 0 && (
          <div className="absolute top-2 right-2">
            <span className="badge badge-warning badge-sm flex items-center gap-1">
              <FaStar className="w-3 h-3" />
              {food.ratings}
            </span>
          </div>
        )}
      </figure>

      {/* Card Body */}
      <div className="card-body p-4 flex-1 flex flex-col">
        {/* Food Name */}
        <h2 className="card-title text-lg font-bold line-clamp-1 mb-2">
          {food.name}
        </h2>

        {/* Description */}
        <p className="text-base-content/70 text-sm line-clamp-2 mb-3 flex-1">
          {food.description}
        </p>

        {/* Food Details */}
        <div className="space-y-2 mb-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-base-content/60">Price:</span>
            <span className="font-bold text-primary text-lg">
              ${food.price}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-base-content/60">Origin:</span>
            <span className="text-sm font-medium">{food.origin}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-base-content/60">Purchased:</span>
            <span className="text-sm font-medium">
              {food.purchaseCount || 0} times
            </span>
          </div>
        </div>

        {/* Added By */}
        <div className="mb-4">
          <p className="text-xs text-base-content/50">
            Added by: <span className="font-medium">{food.addedBy?.name}</span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="card-actions justify-between mt-auto">
          <Link
            to={`/food/${food._id}`}
            className="btn btn-outline btn-primary btn-sm flex-1 mr-2"
          >
            <FaEye className="mr-1" />
            Details
          </Link>
          
          <Link
            to={`/purchase/${food._id}`}
            className="btn btn-primary btn-sm flex-1"
          >
            <FaShoppingCart className="mr-1" />
            Order
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
