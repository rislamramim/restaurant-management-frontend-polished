// import React from 'react';
// import { FaShoppingCart } from 'react-icons/fa';
// import { motion } from 'framer-motion';

// const AllFoodsHeader = () => {
//   const headerVariants = {
//     hidden: { 
//       opacity: 0, 
//       y: -50,
//       scale: 0.8
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: {
//         duration: 0.8,
//         ease: "backOut"
//       }
//     }
//   };

//   return (
//     <motion.div 
//       className="text-center mb-8 relative"
//       variants={headerVariants}
//       initial="hidden"
//       animate="visible"
//     >
//       {/* Background Decoration */}
//       <motion.div
//         className="absolute inset-0 flex justify-center items-center opacity-5"
//         animate={{ rotate: 360 }}
//         transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
//       >
//         <FaShoppingCart className="text-9xl" />
//       </motion.div>

//       <motion.h1 
//         className="text-4xl font-bold text-primary mb-4 relative z-10"
//         whileHover={{ scale: 1.05 }}
//         transition={{ duration: 0.2 }}
//       >
//         <motion.span
//           animate={{ 
//             color: ['#FF6B35', '#F59E0B', '#10B981', '#3B82F6', '#FF6B35']
//           }}
//           transition={{ 
//             duration: 4, 
//             repeat: Infinity, 
//             ease: "linear" 
//           }}
//         >
//           All Foods
//         </motion.span>
//       </motion.h1>
      
//       <motion.p 
//         className="text-lg text-base-content/70 max-w-2xl mx-auto relative z-10"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: 0.3 }}
//       >
//         Discover our complete collection of delicious foods from around the world
//       </motion.p>

//       {/* Floating Food Icons */}
//       <motion.div
//         className="absolute -top-4 left-1/4 text-primary/20 text-4xl"
//         animate={{ 
//           y: [0, -15, 0],
//           rotate: [0, 10, 0]
//         }}
//         transition={{ 
//           duration: 4,
//           repeat: Infinity,
//           ease: "easeInOut"
//         }}
//       >
//         🍕
//       </motion.div>
//       <motion.div
//         className="absolute -top-4 right-1/4 text-secondary/20 text-4xl"
//         animate={{ 
//           y: [0, 15, 0],
//           rotate: [0, -10, 0]
//         }}
//         transition={{ 
//           duration: 4,
//           repeat: Infinity,
//           ease: "easeInOut",
//           delay: 2
//         }}
//       >
//         🍔
//       </motion.div>
//     </motion.div>
//   );
// };

// export default AllFoodsHeader;


import React from 'react';
import { FaUtensils } from 'react-icons/fa';

const AllFoodsHeader = () => {
  return (
    <div className="relative bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-8 mb-8 text-center">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <FaUtensils className="text-9xl mx-auto mt-4" />
      </div>
      
      <div className="relative z-10">
        <h1 className="text-4xl font-bold text-primary mb-4">
          All Foods
        </h1>
        <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
          Discover our complete collection of delicious foods from around the world
        </p>
      </div>
    </div>
  );
};

export default AllFoodsHeader;
