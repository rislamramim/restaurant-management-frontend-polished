import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';

// Import components
import GalleryHeader from '../components/gallery/GalleryHeader';
import GalleryStats from '../components/gallery/GalleryStats';
import CategoryFilter from '../components/gallery/CategoryFilter';
import ImageGrid from '../components/gallery/ImageGrid';
import ImageModal from '../components/gallery/ImageModal';
import CallToAction from '../components/gallery/CallToAction';

const Gallery = () => {
  // State management
  const [allFoods, setAllFoods] = useState([]);
  const [displayedFoods, setDisplayedFoods] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  
  const itemsPerPage = 12;

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  // Fetch all foods from server
  useEffect(() => {
    const fetchFoods = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://restaurant-management-server-tan.vercel.app/foods');
        
        if (response.data.success) {
          const foodsData = response.data.data;
          setAllFoods(foodsData);
          setFilteredFoods(foodsData);
          
          // Initialize with first batch
          const initialBatch = foodsData.slice(0, itemsPerPage);
          setDisplayedFoods(initialBatch);
          setHasMore(foodsData.length > itemsPerPage);
          
          toast.success(`Loaded ${foodsData.length} food images`);
        } else {
          toast.error('Failed to load gallery images');
        }
      } catch (error) {
        console.error('Failed to fetch foods for gallery:', error);
        toast.error('Failed to load gallery');
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, []);

  // Get unique categories
  const categories = ['All', ...new Set(allFoods.map(food => food.category))];

  // Filter foods by category and reset infinite scroll
  useEffect(() => {
    let filtered;
    if (selectedCategory === 'All') {
      filtered = allFoods;
    } else {
      filtered = allFoods.filter(food => food.category === selectedCategory);
    }
    
    setFilteredFoods(filtered);
    
    // Reset infinite scroll
    const initialBatch = filtered.slice(0, itemsPerPage);
    setDisplayedFoods(initialBatch);
    setPage(1);
    setHasMore(filtered.length > itemsPerPage);
  }, [selectedCategory, allFoods]);

  // Load more items for infinite scroll
  const fetchMoreData = useCallback(() => {
    if (displayedFoods.length >= filteredFoods.length) {
      setHasMore(false);
      return;
    }

    setTimeout(() => {
      const nextPage = page + 1;
      const startIndex = page * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      const newItems = filteredFoods.slice(startIndex, endIndex);
      
      setDisplayedFoods(prev => [...prev, ...newItems]);
      setPage(nextPage);
      
      if (endIndex >= filteredFoods.length) {
        setHasMore(false);
      }
    }, 500);
  }, [displayedFoods.length, filteredFoods, page]);

  // Calculate statistics
  const totalFoods = allFoods.length;
  const totalCategories = categories.length - 1;
  const showingCount = filteredFoods.length;

  // Modal handlers
  const openImageModal = (food) => setSelectedImage(food);
  const closeImageModal = () => setSelectedImage(null);

  // Loading state
  if (loading) {
    return (
      <motion.div 
        className="min-h-screen bg-gradient-to-br from-base-100 to-base-200 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          >
            <span className="loading loading-spinner loading-lg text-primary"></span>
          </motion.div>
          <motion.p 
            className="mt-4 text-lg"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Loading gallery images...
          </motion.p>
        </div>
      </motion.div>
    );
  }

  // No foods found state
  if (filteredFoods.length === 0) {
    return (
      <motion.div 
        className="min-h-screen bg-gradient-to-br from-base-100 to-base-200"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="container mx-auto px-4 py-8">
          <GalleryHeader />
          <GalleryStats 
            totalFoods={totalFoods}
            totalCategories={totalCategories}
            showingCount={showingCount}
            selectedCategory={selectedCategory}
          />
          <CategoryFilter 
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            allFoods={allFoods}
            showingCount={showingCount}
          />
          
          <motion.div 
            className="text-center py-12"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div 
              className="text-6xl mb-4"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🔍
            </motion.div>
            <h3 className="text-2xl font-bold mb-2">No Foods Found</h3>
            <p className="text-base-content/70 mb-4">
              No foods available in "{selectedCategory}" category
            </p>
            <motion.button
              onClick={() => setSelectedCategory('All')}
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Show All Foods
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  // Main render
  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-base-100 to-base-200"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 py-8">
        <GalleryHeader />
        
        <GalleryStats 
          totalFoods={totalFoods}
          totalCategories={totalCategories}
          showingCount={showingCount}
          selectedCategory={selectedCategory}
        />
        
        <CategoryFilter 
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          allFoods={allFoods}
          showingCount={showingCount}
        />
        
        <ImageGrid 
          displayedFoods={displayedFoods}
          hasMore={hasMore}
          fetchMoreData={fetchMoreData}
          filteredFoods={filteredFoods}
          onImageClick={openImageModal}
        />
        
        <CallToAction 
          loading={loading}
          allFoods={allFoods}
        />
      </div>

      <ImageModal 
        selectedImage={selectedImage}
        onClose={closeImageModal}
      />
    </motion.div>
  );
};

export default Gallery;
