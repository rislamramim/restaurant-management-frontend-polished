// import React from 'react';
// import { FaUtensils, FaUsers, FaShoppingCart } from 'react-icons/fa';

// const FeaturesSection = () => {
//   const features = [
//     {
//       icon: FaUtensils,
//       title: 'Diverse Cuisine',
//       description: 'Explore foods from different cultures and countries. From traditional Bengali dishes to international favorites.',
//       bgColor: 'bg-primary'
//     },
//     {
//       icon: FaUsers,
//       title: 'Community Driven',
//       description: 'Join a community of food enthusiasts. Share your recipes, discover new flavors, and connect with fellow foodies.',
//       bgColor: 'bg-secondary'
//     },
//     {
//       icon: FaShoppingCart,
//       title: 'Easy Ordering',
//       description: 'Simple and secure ordering process. Browse, select, and order your favorite foods with just a few clicks.',
//       bgColor: 'bg-accent'
//     }
//   ];

//   return (
//     <section className="py-20 bg-base-100">
//       <div className="container mx-auto px-4">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold mb-6">
//             Why Choose <span className="text-primary">TastyBites?</span>
//           </h2>
//           <p className="text-xl text-base-content/70 max-w-3xl mx-auto">
//             We're not just a food platform - we're a community of food lovers bringing the world's flavors to your doorstep.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {features.map((feature, index) => (
//             <div key={index} className="card bg-base-200 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
//               <div className="card-body text-center">
//                 <div className={`mx-auto w-16 h-16 ${feature.bgColor} rounded-full flex items-center justify-center mb-4`}>
//                   <feature.icon className="text-2xl text-white" />
//                 </div>
//                 <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
//                 <p className="text-base-content/70">
//                   {feature.description}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FeaturesSection;


import React from 'react';
import { FaUtensils, FaUsers, FaShoppingCart } from 'react-icons/fa';
import { motion } from 'framer-motion';

const FeaturesSection = () => {
  const features = [
    {
      icon: FaUtensils,
      title: 'Diverse Cuisine',
      description: 'Explore foods from different cultures and countries. From traditional Bengali dishes to international favorites.',
      bgColor: 'bg-primary',
      hoverColor: 'hover:bg-primary-focus',
      textColor: 'text-primary'
    },
    {
      icon: FaUsers,
      title: 'Community Driven',
      description: 'Join a community of food enthusiasts. Share your recipes, discover new flavors, and connect with fellow foodies.',
      bgColor: 'bg-secondary',
      hoverColor: 'hover:bg-secondary-focus',
      textColor: 'text-secondary'
    },
    {
      icon: FaShoppingCart,
      title: 'Easy Ordering',
      description: 'Simple and secure ordering process. Browse, select, and order your favorite foods with just a few clicks.',
      bgColor: 'bg-accent',
      hoverColor: 'hover:bg-accent-focus',
      textColor: 'text-accent'
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  const headerVariants = {
    hidden: { 
      opacity: 0, 
      y: -30 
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

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      y: -10,
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const iconVariants = {
    hidden: { 
      scale: 0,
      rotate: -180
    },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.6,
        ease: "backOut",
        delay: 0.3
      }
    },
    hover: {
      scale: 1.2,
      rotate: [0, -10, 10, 0],
      transition: {
        duration: 0.5
      }
    }
  };

  const titleVariants = {
    hidden: { 
      opacity: 0,
      x: -20
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        delay: 0.4
      }
    }
  };

  const descriptionVariants = {
    hidden: { 
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: 0.5
      }
    }
  };

  return (
    <section className="py-20 bg-base-100 overflow-hidden">
      <motion.div 
        className="container mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Header Section */}
        <motion.div 
          className="text-center mb-16"
          variants={headerVariants}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "backOut" }}
          >
            Why Choose{' '}
            <motion.span 
              className="text-primary"
              animate={{ 
                color: ['#FF6B35', '#F59E0B', '#10B981', '#3B82F6', '#FF6B35']
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              TastyBites?
            </motion.span>
          </motion.h2>
          
          <motion.p 
            className="text-xl text-base-content/70 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            We're not just a food platform - we're a community of food lovers bringing the world's flavors to your doorstep.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="relative group"
              variants={cardVariants}
              whileHover="hover"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {/* Background Glow Effect */}
              <motion.div
                className={`absolute inset-0 ${feature.bgColor} rounded-2xl opacity-0 blur-xl`}
                whileHover={{ opacity: 0.2 }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Main Card */}
              <motion.div 
                className="card bg-base-200 shadow-xl relative z-10 border-2 border-transparent group-hover:border-base-300 transition-all duration-300"
                whileHover={{ 
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" 
                }}
              >
                <div className="card-body text-center p-8">
                  {/* Animated Icon Container */}
                  <motion.div 
                    className={`mx-auto w-20 h-20 ${feature.bgColor} ${feature.hoverColor} rounded-full flex items-center justify-center mb-6 relative overflow-hidden`}
                    variants={iconVariants}
                    whileHover="hover"
                  >
                    {/* Icon Background Animation */}
                    <motion.div
                      className="absolute inset-0 bg-white/20 rounded-full"
                      initial={{ scale: 0, opacity: 0 }}
                      whileHover={{ 
                        scale: [0, 1.5, 0],
                        opacity: [0, 0.5, 0]
                      }}
                      transition={{ duration: 0.6 }}
                    />
                    
                    <motion.div
                      variants={iconVariants}
                      whileHover="hover"
                    >
                      <feature.icon className="text-3xl text-white relative z-10" />
                    </motion.div>
                  </motion.div>

                  {/* Animated Title */}
                  <motion.h3 
                    className={`text-2xl font-bold mb-4 ${feature.textColor}`}
                    variants={titleVariants}
                    whileHover={{ 
                      scale: 1.05,
                      transition: { duration: 0.2 }
                    }}
                  >
                    {feature.title}
                  </motion.h3>

                  {/* Animated Description */}
                  <motion.p 
                    className="text-base-content/70 leading-relaxed"
                    variants={descriptionVariants}
                  >
                    {feature.description}
                  </motion.p>

                  {/* Hover Effect Line */}
                  <motion.div
                    className={`h-1 ${feature.bgColor} rounded-full mt-6 mx-auto`}
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                className={`absolute -top-2 -right-2 w-4 h-4 ${feature.bgColor} rounded-full opacity-60`}
                animate={{ 
                  y: [0, -10, 0],
                  opacity: [0.6, 1, 0.6]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.5
                }}
              />
              
              <motion.div
                className={`absolute -bottom-2 -left-2 w-3 h-3 ${feature.bgColor} rounded-full opacity-40`}
                animate={{ 
                  y: [0, 10, 0],
                  opacity: [0.4, 0.8, 0.4]
                }}
                transition={{ 
                  duration: 2.5,
                  repeat: Infinity,
                  delay: index * 0.7
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Decorative Element */}
        <motion.div
          className="flex justify-center mt-16"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.div
            className="flex space-x-2"
            animate={{ 
              rotate: [0, 360]
            }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className={`w-3 h-3 rounded-full ${
                  i === 0 ? 'bg-primary' : 
                  i === 1 ? 'bg-secondary' : 'bg-accent'
                }`}
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default FeaturesSection;
