import React from 'react';
import { motion } from 'framer-motion';

const NoFoodsFound = ({ searchTerm, setSearchTerm }) => {
  return (
    <motion.div 
      className="text-center py-12"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="text-6xl mb-4"
        animate={{ 
          rotate: [0, 10, -10, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          duration: 2, 
          repeat: Infinity,
          repeatDelay: 1
        }}
      >
        🍽️
      </motion.div>
      
      <motion.h3 
        className="text-2xl font-bold mb-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        No Foods Found
      </motion.h3>
      
      <motion.p 
        className="text-base-content/70 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {searchTerm 
          ? `No foods match your search "${searchTerm}"`
          : "No foods available at the moment"
        }
      </motion.p>
      
      {searchTerm && (
        <motion.button
          onClick={() => setSearchTerm('')}
          className="btn btn-primary"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Clear Search
        </motion.button>
      )}
    </motion.div>
  );
};

export default NoFoodsFound;
