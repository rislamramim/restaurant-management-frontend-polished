// import React from 'react';
// import { FaSearch, FaTimes } from 'react-icons/fa';
// import { motion, AnimatePresence } from 'framer-motion';

// const SearchBar = ({ searchTerm, setSearchTerm }) => {
//   const searchVariants = {
//     hidden: { 
//       opacity: 0, 
//       y: 30,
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
//     }
//   };

//   return (
//     <motion.div 
//       className="max-w-md mx-auto mb-8"
//       variants={searchVariants}
//       initial="hidden"
//       animate="visible"
//     >
//       <motion.div 
//         className="relative"
//         whileHover={{ scale: 1.02 }}
//         transition={{ duration: 0.2 }}
//       >
//         <motion.input
//           type="text"
//           placeholder="Search foods, categories..."
//           className="input input-bordered w-full pl-10 pr-4 focus:ring-2 focus:ring-primary/20 transition-all duration-300"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           whileFocus={{ 
//             scale: 1.02,
//             boxShadow: "0 0 20px rgba(255, 107, 53, 0.2)"
//           }}
//         />
//         <motion.div
//           className="absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/50"
//           animate={{ 
//             rotate: searchTerm ? [0, 360] : 0,
//             scale: searchTerm ? [1, 1.2, 1] : 1
//           }}
//           transition={{ duration: 0.5 }}
//         >
//           <FaSearch />
//         </motion.div>
        
//         {/* Clear Search Button */}
//         <AnimatePresence>
//           {searchTerm && (
//             <motion.button
//               className="absolute right-3 top-1/2 transform -translate-y-1/2 text-base-content/50 hover:text-error"
//               onClick={() => setSearchTerm('')}
//               initial={{ opacity: 0, scale: 0 }}
//               animate={{ opacity: 1, scale: 1 }}
//               exit={{ opacity: 0, scale: 0 }}
//               whileHover={{ scale: 1.2, rotate: 90 }}
//               whileTap={{ scale: 0.9 }}
//             >
//               <FaTimes />
//             </motion.button>
//           )}
//         </AnimatePresence>
//       </motion.div>
//     </motion.div>
//   );
// };

// export default SearchBar;


import React from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="max-w-md mx-auto">
      <div className="relative">
        <input
          type="text"
          placeholder="Search foods, categories..."
          className="input input-bordered w-full pl-10 pr-4"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/50">
          <FaSearch />
        </div>
        
        {/* Clear Search Button */}
        {searchTerm && (
          <button
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-base-content/50 hover:text-error"
            onClick={() => setSearchTerm('')}
          >
            <FaTimes />
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
