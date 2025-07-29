import React from 'react';
import { FaSpinner } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import InfiniteScroll from 'react-infinite-scroll-component';
import ImageCard from './ImageCard';

const ImageGrid = ({ 
  displayedFoods, 
  hasMore, 
  fetchMoreData, 
  filteredFoods, 
  onImageClick 
}) => {
  return (
    <InfiniteScroll
      dataLength={displayedFoods.length}
      next={fetchMoreData}
      hasMore={hasMore}
      loader={
        <motion.div 
          className="text-center py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="inline-block"
          >
            <FaSpinner className="text-2xl text-primary" />
          </motion.div>
          <p className="mt-2">Loading more delicious foods...</p>
        </motion.div>
      }
      endMessage={
        <motion.div 
          className="text-center py-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🎉
          </motion.div>
          <p className="text-lg font-semibold mt-2">
            You've seen all {filteredFoods.length} delicious foods!
          </p>
          <p className="text-base-content/70">
            Check back later for more amazing food additions.
          </p>
        </motion.div>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        <AnimatePresence>
          {displayedFoods.map((food, index) => (
            <ImageCard
              key={food._id}
              food={food}
              index={index}
              onImageClick={onImageClick}
            />
          ))}
        </AnimatePresence>
      </div>
    </InfiniteScroll>
  );
};

export default ImageGrid;
