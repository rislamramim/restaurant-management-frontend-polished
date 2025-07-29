import React from 'react';
import { FaImages, FaFilter, FaEye } from 'react-icons/fa';
import { motion } from 'framer-motion';

const GalleryStats = ({ totalFoods, totalCategories, showingCount, selectedCategory }) => {
  const statsVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const statItemVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 20
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "backOut"
      }
    }
  };

  return (
    <motion.div 
      className="stats shadow w-full mb-8"
      variants={statsVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div 
        className="stat"
        variants={statItemVariants}
        whileHover={{ scale: 1.05, y: -5 }}
      >
        <div className="stat-figure text-primary">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <FaImages className="text-3xl" />
          </motion.div>
        </div>
        <div className="stat-title">Total Foods</div>
        <motion.div 
          className="stat-value text-primary"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {totalFoods}
        </motion.div>
        <div className="stat-desc">Available in gallery</div>
      </motion.div>
      
      <motion.div 
        className="stat"
        variants={statItemVariants}
        whileHover={{ scale: 1.05, y: -5 }}
      >
        <div className="stat-figure text-secondary">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            <FaFilter className="text-3xl" />
          </motion.div>
        </div>
        <div className="stat-title">Categories</div>
        <motion.div 
          className="stat-value text-secondary"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          {totalCategories}
        </motion.div>
        <div className="stat-desc">Different food types</div>
      </motion.div>

      <motion.div 
        className="stat"
        variants={statItemVariants}
        whileHover={{ scale: 1.05, y: -5 }}
      >
        <div className="stat-figure text-accent">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <FaEye className="text-3xl" />
          </motion.div>
        </div>
        <div className="stat-title">Showing</div>
        <motion.div 
          className="stat-value text-accent"
          key={showingCount}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {showingCount}
        </motion.div>
        <div className="stat-desc">
          {selectedCategory === 'All' ? 'All foods' : `${selectedCategory} items`}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default GalleryStats;
