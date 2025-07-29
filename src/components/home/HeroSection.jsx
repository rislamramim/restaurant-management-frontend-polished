// import React from 'react';
// import { Link } from 'react-router-dom';
// import { FaUtensils, FaStar, FaArrowRight } from 'react-icons/fa';

// const HeroSection = ({ stats }) => {
//   return (
//     <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
//       {/* Background Image with Overlay */}
//       <div 
//         className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//         style={{
//           backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
//         }}
//       >
//         <div className="absolute inset-0 bg-black/60"></div>
//       </div>

//       {/* Hero Content */}
//       <div className="relative z-10 container mx-auto px-4 text-center text-white">
//         <div className="max-w-4xl mx-auto">
//           <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
//             Welcome to{' '}
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
//               TastyBites
//             </span>
//           </h1>
          
//           <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
//             Discover delicious foods from around the world. Connect with food lovers, 
//             share your culinary creations, and order your favorite meals with just a few clicks!
//           </p>

//           <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
//             <Link 
//               to="/all-foods" 
//               className="btn btn-primary btn-lg px-8 py-4 text-lg hover:scale-105 transition-transform"
//             >
//               <FaUtensils className="mr-2" />
//               Explore Foods
//               <FaArrowRight className="ml-2" />
//             </Link>
            
//             <Link 
//               to="/gallery" 
//               className="btn btn-outline btn-secondary btn-lg px-8 py-4 text-lg hover:scale-105 transition-transform"
//             >
//               <FaStar className="mr-2" />
//               View Gallery
//             </Link>
//           </div>

//           {/* Stats */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
//             <div className="text-center">
//               <div className="text-4xl font-bold text-orange-400">{stats.totalFoods}+</div>
//               <div className="text-gray-300">Delicious Foods</div>
//             </div>
//             <div className="text-center">
//               <div className="text-4xl font-bold text-red-400">500+</div>
//               <div className="text-gray-300">Happy Customers</div>
//             </div>
//             <div className="text-center">
//               <div className="text-4xl font-bold text-yellow-400">1000+</div>
//               <div className="text-gray-300">Orders Delivered</div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Scroll Indicator */}
//       <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
//         <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
//           <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;




import React from 'react';
import { Link } from 'react-router-dom';
import { FaUtensils, FaStar, FaArrowRight } from 'react-icons/fa';
import { motion } from 'framer-motion';

const HeroSection = ({ stats, loading }) => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1,
        staggerChildren: 0.3
      }
    }
  };

  const titleVariants = {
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
        duration: 1,
        ease: "easeOut"
      }
    }
  };

  const textVariants = {
    hidden: { 
      opacity: 0, 
      y: 30 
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

  const buttonVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8 
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2
      }
    },
    tap: {
      scale: 0.95
    }
  };

  const statsVariants = {
    hidden: { 
      opacity: 0, 
      y: 50 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const statItemVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.5 
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "backOut"
      }
    }
  };

  const scrollIndicatorVariants = {
    hidden: { 
      opacity: 0, 
      y: 20 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 1.5
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
        }}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <motion.div 
          className="absolute inset-0 bg-black/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        />
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <motion.div 
          className="max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            variants={titleVariants}
          >
            Welcome to{' '}
            <motion.span 
              className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500"
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] 
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              TastyBites
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed"
            variants={textVariants}
          >
            Discover delicious foods from around the world. Connect with food lovers, 
            share your culinary creations, and order your favorite meals with just a few clicks!
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            variants={textVariants}
          >
            <motion.div
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <Link 
                to="/all-foods" 
                className="btn btn-primary btn-lg px-8 py-4 text-lg transition-transform"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <FaUtensils className="mr-2" />
                </motion.div>
                Explore Foods
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                >
                  <FaArrowRight className="ml-2" />
                </motion.div>
              </Link>
            </motion.div>
            
            <motion.div
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <Link 
                to="/gallery" 
                className="btn btn-outline btn-secondary btn-lg px-8 py-4 text-lg transition-transform"
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <FaStar className="mr-2" />
                </motion.div>
                View Gallery
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats */}
          {!loading && (
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto"
              variants={statsVariants}
            >
              <motion.div 
                className="text-center"
                variants={statItemVariants}
                whileHover={{ scale: 1.1 }}
              >
                <motion.div 
                  className="text-4xl font-bold text-orange-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 2, delay: 1 }}
                >
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.5 }}
                  >
                    {stats.totalFoods}+
                  </motion.span>
                </motion.div>
                <div className="text-gray-300">Delicious Foods</div>
              </motion.div>
              
              <motion.div 
                className="text-center"
                variants={statItemVariants}
                whileHover={{ scale: 1.1 }}
              >
                <motion.div 
                  className="text-4xl font-bold text-red-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 2, delay: 1.2 }}
                >
                  500+
                </motion.div>
                <div className="text-gray-300">Happy Customers</div>
              </motion.div>
              
              <motion.div 
                className="text-center"
                variants={statItemVariants}
                whileHover={{ scale: 1.1 }}
              >
                <motion.div 
                  className="text-4xl font-bold text-yellow-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 2, delay: 1.4 }}
                >
                  1000+
                </motion.div>
                <div className="text-gray-300">Orders Delivered</div>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        variants={scrollIndicatorVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div 
          className="w-6 h-10 border-2 border-white rounded-full flex justify-center cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          whileHover={{ scale: 1.2 }}
        >
          <motion.div 
            className="w-1 h-3 bg-white rounded-full mt-2"
            animate={{ 
              opacity: [1, 0.3, 1],
              y: [0, 3, 0]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
