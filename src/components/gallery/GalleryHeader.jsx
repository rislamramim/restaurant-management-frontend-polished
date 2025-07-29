import React from 'react';
import { FaImages } from 'react-icons/fa';
import { motion } from 'framer-motion';

const GalleryHeader = () => {
  const headerVariants = {
    hidden: { 
      opacity: 0, 
      y: -50,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "backOut"
      }
    }
  };

  return (
    <motion.div 
      className="text-center mb-8 relative"
      variants={headerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Background Decoration */}
      <motion.div
        className="absolute inset-0 flex justify-center items-center opacity-5"
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
      >
        <FaImages className="text-9xl" />
      </motion.div>

      <motion.h1 
        className="text-4xl font-bold text-primary mb-4 flex items-center justify-center gap-3 relative z-10"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <FaImages />
        </motion.div>
        Food Gallery
      </motion.h1>
      
      <motion.p 
        className="text-lg text-base-content/70 max-w-2xl mx-auto relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        Explore our delicious food collection through beautiful photography from our community
      </motion.p>
    </motion.div>
  );
};

export default GalleryHeader;
