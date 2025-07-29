import React from 'react';
import { FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const CategoryFilter = ({ 
  categories, 
  selectedCategory, 
  setSelectedCategory, 
  allFoods, 
  showingCount 
}) => {
  return (
    <motion.div 
      className="mb-8"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category, index) => (
          <motion.button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`btn btn-sm transition-all duration-200 ${
              selectedCategory === category 
                ? 'btn-primary' 
                : 'btn-outline btn-primary hover:btn-primary'
            }`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {category}
            {category !== 'All' && (
              <motion.span 
                className="badge badge-sm ml-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {allFoods.filter(food => food.category === category).length}
              </motion.span>
            )}
          </motion.button>
        ))}
      </div>
      
      {/* Active Filter Info */}
      <AnimatePresence>
        {selectedCategory !== 'All' && (
          <motion.div 
            className="text-center mt-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div 
              className="badge badge-primary badge-lg"
              whileHover={{ scale: 1.05 }}
            >
              Showing {showingCount} {selectedCategory} items
              <motion.button 
                onClick={() => setSelectedCategory('All')}
                className="ml-2 hover:text-error"
                whileHover={{ scale: 1.2, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaTimes />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CategoryFilter;
