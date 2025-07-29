import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter a valid email');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success('Thank you for subscribing! 🎉');
      setEmail('');
      setIsLoading(false);
    }, 1000);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-base-200 to-base-300 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-10">
        <motion.div 
          className="absolute top-10 left-10 text-4xl"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          📧
        </motion.div>
        <motion.div 
          className="absolute top-20 right-20 text-3xl"
          animate={{ rotate: [0, -15, 15, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          📬
        </motion.div>
        <motion.div 
          className="absolute bottom-20 left-20 text-5xl"
          animate={{ rotate: [0, 20, -20, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          💌
        </motion.div>
        <motion.div 
          className="absolute bottom-10 right-10 text-2xl"
          animate={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          📮
        </motion.div>
      </div>

      <motion.div 
        className="container mx-auto px-4 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="max-w-2xl mx-auto text-center">
          
          {/* Header Section */}
          <motion.div variants={itemVariants}>
            <motion.h3 
              className="text-4xl font-bold mb-4 text-primary flex items-center justify-center gap-3"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <motion.span
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  repeatDelay: 3
                }}
              >
                📧
              </motion.span>
              Stay Updated!
            </motion.h3>
          </motion.div>

          <motion.div variants={itemVariants}>
            <motion.p 
              className="text-lg text-base-content/70 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Subscribe to our newsletter for special offers, new menu items, delicious recipes, and exclusive food tips delivered straight to your inbox!
            </motion.p>
          </motion.div>

          {/* Newsletter Form */}
          <motion.div variants={itemVariants}>
            <motion.form 
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <motion.input
                type="email"
                placeholder="Enter your email address"
                className="input input-bordered flex-1 text-lg py-3 focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                whileFocus={{ 
                  scale: 1.02,
                  boxShadow: "0 0 20px rgba(255, 107, 53, 0.2)"
                }}
                transition={{ duration: 0.2 }}
              />
              <motion.button
                type="submit"
                disabled={isLoading}
                className={`btn btn-primary btn-lg px-8 py-3 text-lg ${isLoading ? 'loading' : ''}`}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 5px 15px rgba(255, 107, 53, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                {isLoading ? (
                  <span className="loading loading-spinner loading-sm"></span>
                ) : (
                  <>
                    Subscribe
                    <motion.span
                      className="ml-2"
                      animate={{ x: [0, 3, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                    >
                      📬
                    </motion.span>
                  </>
                )}
              </motion.button>
            </motion.form>
          </motion.div>

          {/* Privacy Notice */}
          <motion.div variants={itemVariants}>
            <motion.p 
              className="text-sm text-base-content/50 mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              🔒 We respect your privacy. Unsubscribe at any time. No spam, just delicious updates!
            </motion.p>
          </motion.div>

          {/* Benefits Section */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8"
          >
            {[
              { icon: '🎁', title: 'Exclusive Offers', desc: 'Special discounts for subscribers' },
              { icon: '🍽️', title: 'New Menu Items', desc: 'Be first to try new dishes' },
              { icon: '👨‍🍳', title: 'Chef Tips', desc: 'Professional cooking secrets' }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                className="card bg-base-100 shadow-md p-4 hover:shadow-lg transition-all duration-300"
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <motion.div
                  className="text-2xl mb-2"
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    repeatDelay: 4,
                    delay: index * 0.5
                  }}
                >
                  {benefit.icon}
                </motion.div>
                <h4 className="font-bold text-primary text-sm mb-1">{benefit.title}</h4>
                <p className="text-xs text-base-content/60">{benefit.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Social Proof */}
          <motion.div 
            variants={itemVariants}
            className="mt-8 p-4 bg-primary/10 rounded-lg border-l-4 border-primary"
          >
            <motion.div
              className="flex items-center justify-center gap-2 text-primary font-bold"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
            >
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🎉
              </motion.span>
              <span>Join 10,000+ food lovers already subscribed!</span>
              <motion.span
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                ⭐
              </motion.span>
            </motion.div>
            <p className="text-sm text-base-content/70 mt-2">
              "Best food newsletter I've ever subscribed to!" - Sarah K.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-1/2 left-4 w-3 h-3 bg-primary rounded-full opacity-60"
        animate={{ 
          y: [0, -20, 0],
          opacity: [0.6, 1, 0.6]
        }}
        transition={{ 
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-1/3 right-8 w-2 h-2 bg-secondary rounded-full opacity-50"
        animate={{ 
          y: [0, 15, 0],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ 
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
    </section>
  );
};

export default NewsletterSection;
