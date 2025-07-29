import React from 'react';
import { FaEye } from 'react-icons/fa';
import { motion } from 'framer-motion';

const ImageCard = ({ food, index, onImageClick }) => {
  const imageVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 50
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      y: -10,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const overlayVariants = {
    hidden: { 
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <motion.div 
      className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer"
      variants={imageVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      whileHover="hover"
      layout
      onClick={() => onImageClick(food)}
    >
      {/* Food Image */}
      <div className="aspect-square overflow-hidden">
        <motion.img
          src={food.image}
          alt={food.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x300?text=Food+Image';
          }}
        />
      </div>
      
      {/* Animated Overlay */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100"
        variants={overlayVariants}
        initial="hidden"
        whileHover="visible"
      >
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <motion.h3 
            className="text-lg font-bold mb-1 line-clamp-1"
            initial={{ y: 20, opacity: 0 }}
            whileHover={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {food.name}
          </motion.h3>
          <motion.p 
            className="text-sm opacity-90 mb-2"
            initial={{ y: 20, opacity: 0 }}
            whileHover={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {food.category}
          </motion.p>
          <motion.div 
            className="flex items-center justify-between"
            initial={{ y: 20, opacity: 0 }}
            whileHover={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <span className="text-lg font-bold text-yellow-400">৳{food.price}</span>
            <motion.button 
              onClick={(e) => {
                e.stopPropagation();
                onImageClick(food);
              }}
              className="btn btn-circle btn-sm btn-primary"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaEye />
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Animated Badges */}
      <motion.div 
        className="absolute top-2 left-2"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.1 }}
      >
        <span className="badge badge-primary badge-sm">
          {food.category}
        </span>
      </motion.div>

      <motion.div 
        className="absolute top-2 right-2"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.1 }}
      >
        <span className="badge badge-success badge-sm font-bold">
          ৳{food.price}
        </span>
      </motion.div>

      <motion.div 
        className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100"
        initial={{ opacity: 0, y: 20 }}
        whileHover={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <span className="badge badge-ghost badge-xs text-white">
          by {food.addedBy?.name}
        </span>
      </motion.div>

      {/* Floating Elements */}
      <motion.div
        className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full opacity-60"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.6, 1, 0.6]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          delay: index * 0.2
        }}
      />
    </motion.div>
  );
};

export default ImageCard;
