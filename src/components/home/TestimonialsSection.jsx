// import React from 'react';
// import { FaQuoteLeft } from 'react-icons/fa';

// const TestimonialsSection = () => {
//   const testimonials = [
//     {
//       name: 'Sarah Ahmed',
//       role: 'Food Enthusiast',
//       text: 'Amazing platform! I discovered so many delicious local foods that I never knew existed. The ordering process is super smooth.',
//       avatar: 'Sarah+Ahmed'
//     },
//     {
//       name: 'Karim Rahman',
//       role: 'Home Chef',
//       text: 'As a home cook, this platform helped me share my recipes with a wider audience. Great community support!',
//       avatar: 'Karim+Rahman'
//     },
//     {
//       name: 'Fatima Khan',
//       role: 'Regular Customer',
//       text: 'Best food discovery platform in Bangladesh! Quality foods, fair prices, and excellent service.',
//       avatar: 'Fatima+Khan'
//     }
//   ];

//   return (
//     <section className="py-20 bg-base-100">
//       <div className="container mx-auto px-4">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold mb-6">
//             What Our <span className="text-accent">Customers Say</span>
//           </h2>
//           <p className="text-xl text-base-content/70">
//             Real reviews from our satisfied food lovers
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {testimonials.map((testimonial, index) => (
//             <div key={index} className="card bg-base-200 shadow-xl">
//               <div className="card-body">
//                 <FaQuoteLeft className="text-3xl text-primary mb-4" />
//                 <p className="text-base-content/80 mb-6">
//                   "{testimonial.text}"
//                 </p>
//                 <div className="flex items-center gap-4">
//                   <div className="avatar">
//                     <div className="w-12 rounded-full">
//                       <img 
//                         src={`https://ui-avatars.com/api/?name=${testimonial.avatar}&background=FF6B35&color=fff`} 
//                         alt={testimonial.name} 
//                       />
//                     </div>
//                   </div>
//                   <div>
//                     <div className="font-bold">{testimonial.name}</div>
//                     <div className="text-sm text-base-content/60">{testimonial.role}</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TestimonialsSection;

import React from 'react';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { motion } from 'framer-motion';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Sarah Ahmed',
      role: 'Food Enthusiast',
      text: 'Amazing platform! I discovered so many delicious local foods that I never knew existed. The ordering process is super smooth.',
      avatar: 'Sarah+Ahmed',
      rating: 5,
      color: 'from-pink-500 to-rose-500'
    },
    {
      name: 'Karim Rahman',
      role: 'Home Chef',
      text: 'As a home cook, this platform helped me share my recipes with a wider audience. Great community support!',
      avatar: 'Karim+Rahman',
      rating: 5,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Fatima Khan',
      role: 'Regular Customer',
      text: 'Best food discovery platform in Bangladesh! Quality foods, fair prices, and excellent service.',
      avatar: 'Fatima+Khan',
      rating: 5,
      color: 'from-purple-500 to-indigo-500'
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

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 100,
      rotateX: -15
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    },
    hover: {
      y: -15,
      rotateY: 5,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const quoteVariants = {
    hidden: { 
      scale: 0,
      rotate: -180,
      opacity: 0
    },
    visible: {
      scale: 1,
      rotate: 0,
      opacity: 1,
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

  const textVariants = {
    hidden: { 
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.4
      }
    }
  };

  const avatarVariants = {
    hidden: { 
      scale: 0,
      opacity: 0
    },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        delay: 0.5,
        ease: "backOut"
      }
    },
    hover: {
      scale: 1.1,
      rotate: [0, -5, 5, 0],
      transition: {
        duration: 0.4
      }
    }
  };

  const starsVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delay: 0.6
      }
    }
  };

  const starVariants = {
    hidden: { 
      scale: 0,
      rotate: -180
    },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.4,
        ease: "backOut"
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-base-200 to-base-100 overflow-hidden">
      <motion.div 
        className="container mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Header Section */}
        <motion.div 
          className="text-center mb-16 relative"
          variants={headerVariants}
        >
          {/* Background Decoration */}
          <motion.div
            className="absolute inset-0 flex justify-center items-center opacity-5"
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          >
            <FaQuoteLeft className="text-9xl" />
          </motion.div>

          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6 relative z-10"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "backOut" }}
          >
            What Our{' '}
            <motion.span 
              className="text-accent"
              animate={{ 
                textShadow: [
                  "0 0 0px #FF6B35",
                  "0 0 20px #FF6B35",
                  "0 0 0px #FF6B35"
                ]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Customers Say
            </motion.span>
          </motion.h2>
          
          <motion.p 
            className="text-xl text-base-content/70 relative z-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Real reviews from our satisfied food lovers
          </motion.p>

          {/* Floating Quote Marks */}
          <motion.div
            className="absolute -top-4 left-1/4 text-accent/20 text-4xl"
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            "
          </motion.div>
          <motion.div
            className="absolute -top-4 right-1/4 text-accent/20 text-4xl"
            animate={{ 
              y: [0, 10, 0],
              rotate: [0, -5, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5
            }}
          >
            "
          </motion.div>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="relative group perspective-1000"
              variants={cardVariants}
              whileHover="hover"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {/* Background Glow */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r ${testimonial.color} rounded-2xl opacity-0 blur-xl`}
                whileHover={{ opacity: 0.3 }}
                transition={{ duration: 0.3 }}
              />

              {/* Main Card */}
              <motion.div 
                className="card bg-base-100 shadow-xl relative z-10 border border-base-300 overflow-hidden"
                whileHover={{ 
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                  borderColor: "rgba(255, 107, 53, 0.3)"
                }}
              >
                {/* Card Background Pattern */}
                <motion.div
                  className="absolute inset-0 opacity-5"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FF6B35' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                  }}
                />

                <div className="card-body p-8 relative z-10">
                  {/* Animated Quote Icon */}
                  <motion.div
                    variants={quoteVariants}
                    whileHover="hover"
                    className="relative"
                  >
                    <FaQuoteLeft className={`text-4xl bg-gradient-to-r ${testimonial.color} bg-clip-text text-transparent mb-6`} />
                    
                    {/* Quote Icon Glow */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${testimonial.color} rounded-full opacity-0 blur-md`}
                      whileHover={{ opacity: 0.3 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>

                  {/* Testimonial Text */}
                  <motion.p 
                    className="text-base-content/80 mb-6 text-lg leading-relaxed relative"
                    variants={textVariants}
                  >
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-accent to-transparent"
                    />
                    "{testimonial.text}"
                  </motion.p>

                  {/* Rating Stars */}
                  <motion.div 
                    className="flex justify-center mb-6"
                    variants={starsVariants}
                  >
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        variants={starVariants}
                        whileHover={{ 
                          scale: 1.3,
                          rotate: 360,
                          transition: { duration: 0.3 }
                        }}
                      >
                        <FaStar className="text-yellow-400 text-xl mx-1" />
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* User Info */}
                  <motion.div 
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                  >
                    {/* Avatar */}
                    <motion.div 
                      className="avatar relative"
                      variants={avatarVariants}
                      whileHover="hover"
                    >
                      <motion.div 
                        className="w-16 h-16 rounded-full ring-4 ring-accent/20 ring-offset-2 ring-offset-base-100"
                        whileHover={{ 
                          ringColor: "rgba(255, 107, 53, 0.5)",
                          scale: 1.05
                        }}
                      >
                        <img 
                          src={`https://ui-avatars.com/api/?name=${testimonial.avatar}&background=FF6B35&color=fff&size=128`} 
                          alt={testimonial.name}
                          className="w-full h-full rounded-full object-cover"
                        />
                      </motion.div>
                      
                      {/* Avatar Glow */}
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-r ${testimonial.color} rounded-full opacity-0 blur-md`}
                        whileHover={{ opacity: 0.4 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>

                    {/* User Details */}
                    <motion.div
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <motion.div 
                        className="font-bold text-lg"
                        whileHover={{ 
                          color: "#FF6B35",
                          transition: { duration: 0.2 }
                        }}
                      >
                        {testimonial.name}
                      </motion.div>
                      <motion.div 
                        className="text-sm text-base-content/60"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                      >
                        {testimonial.role}
                      </motion.div>
                    </motion.div>
                  </motion.div>
                </div>

                {/* Card Corner Decoration */}
                <motion.div
                  className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl ${testimonial.color} opacity-10`}
                  style={{ clipPath: "polygon(100% 0%, 0% 0%, 100% 100%)" }}
                  whileHover={{ opacity: 0.2 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                className={`absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r ${testimonial.color} rounded-full opacity-60`}
                animate={{ 
                  y: [0, -15, 0],
                  scale: [1, 1.2, 1],
                  opacity: [0.6, 1, 0.6]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.5
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Decoration */}
        <motion.div
          className="flex justify-center mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.div
            className="flex items-center space-x-4"
            animate={{ 
              scale: [1, 1.05, 1]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "linear"
                }}
              >
                <FaStar className="text-yellow-400 text-2xl" />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default TestimonialsSection;
