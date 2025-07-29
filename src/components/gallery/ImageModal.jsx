import React from 'react';
import { Link } from 'react-router-dom';
import { FaEye, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const ImageModal = ({ selectedImage, onClose }) => {
  const modalVariants = {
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
        duration: 0.4,
        ease: "backOut"
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <AnimatePresence>
      {selectedImage && (
        <motion.div 
          className="modal modal-open"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div 
            className="modal-box max-w-4xl"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <motion.h3 
                  className="font-bold text-2xl"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {selectedImage.name}
                </motion.h3>
                <motion.p 
                  className="text-base-content/70"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {selectedImage.category}
                </motion.p>
              </div>
              <motion.button 
                onClick={onClose}
                className="btn btn-circle btn-ghost"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaTimes />
              </motion.button>
            </div>
            
            <motion.div 
              className="mb-4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              <img
                src={selectedImage.image}
                alt={selectedImage.name}
                className="w-full h-96 object-cover rounded-lg"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/800x400?text=Food+Image';
                }}
              />
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div>
                <p className="text-sm text-base-content/60 mb-2">Description:</p>
                <p className="text-sm">{selectedImage.description}</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-base-content/60">Price:</span>
                  <span className="font-bold text-primary">৳{selectedImage.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-base-content/60">Origin:</span>
                  <span className="text-sm">{selectedImage.origin}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-base-content/60">Added by:</span>
                  <span className="text-sm">{selectedImage.addedBy?.name}</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="modal-action"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  to={`/food/${selectedImage._id}`}
                  className="btn btn-primary"
                  onClick={onClose}
                >
                  <FaEye className="mr-2" />
                  View Details
                </Link>
              </motion.div>
              <motion.button 
                onClick={onClose} 
                className="btn btn-ghost"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Close
              </motion.button>
            </motion.div>
          </motion.div>
          <motion.div 
            className="modal-backdrop" 
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ImageModal;
