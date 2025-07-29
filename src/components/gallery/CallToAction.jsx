import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CallToAction = ({ loading, allFoods }) => {
  if (loading || allFoods.length === 0) return null;

  return (
    <motion.div 
      className="text-center mt-12"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="bg-base-200 p-8 rounded-lg"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        <motion.h3 
          className="text-2xl font-bold mb-4"
          whileHover={{ scale: 1.05 }}
        >
          Love What You See?
        </motion.h3>
        <p className="text-base-content/70 mb-6">
          Explore our full menu and order your favorite dishes
        </p>
        <div className="space-x-4">
          <motion.div
            className="inline-block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/all-foods" className="btn btn-primary">
              Browse All Foods
            </Link>
          </motion.div>
          <motion.div
            className="inline-block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/add-food" className="btn btn-secondary">
              Add Your Food
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CallToAction;
