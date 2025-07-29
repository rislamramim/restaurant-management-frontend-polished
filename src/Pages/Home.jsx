// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// // Import child components
// import HeroSection from '../components/home/HeroSection';
// import FeaturesSection from '../components/home/FeaturesSection';
// import TestimonialsSection from '../components/home/TestimonialsSection';
// import CTASection from '../components/home/CTASection';
// import NewsletterSection from '../components/home/NewsletterSection';

// const Home = () => {
//   const [stats, setStats] = useState({
//     totalFoods: 0,
//     totalUsers: 0,
//     totalOrders: 0,
//   });
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   const fetchStats = async () => {
//     try {
//       // Fetch foods count from existing API
//       const foodsResponse = await axios.get('http://localhost:5000/foods');
//       if (foodsResponse.data.success) {
//         const totalFoods = foodsResponse.data.data.length;
        
//         // Set stats with real food count and estimated other values
//         setStats({
//           totalFoods: totalFoods,
//           totalUsers: Math.floor(totalFoods * 2.5), // Estimated users
//           totalOrders: Math.floor(totalFoods * 1.8), // Estimated orders
//         });
//       }
//     } catch (error) {
//       console.error('Failed to fetch stats:', error);
//       // Fallback to default values if API fails
//       setStats({
//         totalFoods: 150,
//         totalUsers: 500,
//         totalOrders: 1000,
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen">
//       <HeroSection stats={stats} loading={loading} />
//       <FeaturesSection />
//       <TestimonialsSection />
//       <CTASection />
//       <NewsletterSection />
//     </div>
//   );
// };

// export default Home;




import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

// Import child components
import HeroSection from '../components/home/HeroSection';
import FeaturesSection from '../components/home/FeaturesSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import CTASection from '../components/home/CTASection';
import NewsletterSection from '../components/home/NewsletterSection';

const Home = () => {
  const [stats, setStats] = useState({
    totalFoods: 0,
    totalUsers: 0,
    totalOrders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Fetch foods count from existing API
      const foodsResponse = await axios.get('http://localhost:5000/foods');
      if (foodsResponse.data.success) {
        const totalFoods = foodsResponse.data.data.length;
        
        // Set stats with real food count and estimated other values
        setStats({
          totalFoods: totalFoods,
          totalUsers: Math.floor(totalFoods * 2.5), // Estimated users
          totalOrders: Math.floor(totalFoods * 1.8), // Estimated orders
        });
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
      // Fallback to default values if API fails
      setStats({
        totalFoods: 150,
        totalUsers: 500,
        totalOrders: 1000,
      });
    } finally {
      setLoading(false);
    }
  };

  // Animation variants for page sections
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.3
      }
    }
  };

  const sectionVariants = {
    hidden: { 
      opacity: 0, 
      y: 50 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div 
      className="min-h-screen"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={sectionVariants}>
        <HeroSection stats={stats} loading={loading} />
      </motion.div>
      
      <motion.div variants={sectionVariants}>
        <FeaturesSection />
      </motion.div>
      
      <motion.div variants={sectionVariants}>
        <TestimonialsSection />
      </motion.div>
      
      <motion.div variants={sectionVariants}>
        <CTASection />
      </motion.div>
      
      <motion.div variants={sectionVariants}>
        <NewsletterSection />
      </motion.div>
    </motion.div>
  );
};

export default Home;
