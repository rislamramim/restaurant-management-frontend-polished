import React from 'react';
import { motion } from 'framer-motion';

const ResultsCount = ({ filteredFoods, totalFoods, searchTerm }) => {
  return (
    <motion.div 
      className="mb-6"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <motion.p 
        className="text-base-content/70"
        key={filteredFoods.length}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        Showing <motion.span 
          className="font-bold text-primary"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 0.5 }}
        >
          {filteredFoods.length}
        </motion.span> of <span className="font-bold">{totalFoods}</span> foods
        {searchTerm && (
          <motion.span 
            className="ml-2 text-primary font-medium"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            for "{searchTerm}"
          </motion.span>
        )}
      </motion.p>
    </motion.div>
  );
};

export default ResultsCount;
