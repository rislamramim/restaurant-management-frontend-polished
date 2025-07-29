import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaWhatsapp,
  FaTelegram
} from 'react-icons/fa';

const ContactInfo = () => {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const contactMethods = [
    {
      icon: FaPhone,
      title: 'Call Us',
      primary: '+880 1234-567890',
      secondary: '+880 9876-543210',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: FaWhatsapp,
      title: 'WhatsApp',
      primary: '+880 1234-567890',
      secondary: 'Quick Response',
      color: 'text-green-500',
      bgColor: 'bg-green-100'
    },
    {
      icon: FaEnvelope,
      title: 'Email Us',
      primary: 'info@tastybites.com',
      secondary: 'support@tastybites.com',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: FaTelegram,
      title: 'Telegram',
      primary: '@tastybites_bd',
      secondary: '24/7 Support',
      color: 'text-blue-500',
      bgColor: 'bg-blue-100'
    }
  ];

  const businessHours = [
    { day: 'Monday - Friday', time: '9:00 AM - 11:00 PM', isOpen: true },
    { day: 'Saturday', time: '10:00 AM - 12:00 AM', isOpen: true },
    { day: 'Sunday', time: '11:00 AM - 10:00 PM', isOpen: true },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-base-100 to-base-200">
      <motion.div 
        className="container mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Section Header */}
        <motion.div 
          className="text-center mb-12"
          variants={itemVariants}
        >
          <motion.h2 
            className="text-4xl font-bold text-primary mb-4"
            whileHover={{ scale: 1.05 }}
          >
            Get In Touch
          </motion.h2>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            Ready to satisfy your cravings? Contact us through any of these convenient methods!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Methods */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-6 text-center lg:text-left">
              📞 Contact Methods
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactMethods.map((method, index) => (
                <motion.div
                  key={index}
                  className="card bg-base-100 shadow-lg p-6 hover:shadow-xl transition-all duration-300"
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className={`w-12 h-12 rounded-full ${method.bgColor} flex items-center justify-center`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <method.icon className={`text-xl ${method.color}`} />
                    </motion.div>
                    <div className="flex-1">
                      <h4 className="font-bold text-base-content">{method.title}</h4>
                      <p className="text-sm text-primary font-medium">{method.primary}</p>
                      <p className="text-xs text-base-content/60">{method.secondary}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Location */}
            <motion.div
              className="card bg-base-100 shadow-lg p-6 mt-6"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-start gap-4">
                <motion.div 
                  className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0"
                  whileHover={{ scale: 1.1 }}
                >
                  <FaMapMarkerAlt className="text-xl text-red-600" />
                </motion.div>
                <div>
                  <h4 className="font-bold text-base-content mb-2">📍 Our Location</h4>
                  <p className="text-primary font-medium">TastyBites Main Branch</p>
                  <p className="text-sm text-base-content/70">123 Food Street, Gulshan-1</p>
                  <p className="text-sm text-base-content/70">Dhaka-1212, Bangladesh</p>
                  <motion.button
                    className="btn btn-sm btn-outline btn-primary mt-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View on Map
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Business Hours */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-6 text-center lg:text-left">
              🕒 Business Hours
            </h3>
            
            <motion.div 
              className="card bg-base-100 shadow-lg p-6"
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                  <FaClock className="text-xl text-primary" />
                </motion.div>
                <div>
                  <h4 className="font-bold text-primary">We're Open!</h4>
                  <p className="text-sm text-base-content/60">Ready to serve you</p>
                </div>
              </div>

              <div className="space-y-3">
                {businessHours.map((schedule, index) => (
                  <motion.div
                    key={index}
                    className="flex justify-between items-center p-3 rounded-lg bg-base-200 hover:bg-base-300 transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    <span className="font-medium text-base-content">{schedule.day}</span>
                    <div className="text-right">
                      <span className="font-bold text-primary">{schedule.time}</span>
                      <div className="flex items-center gap-2 justify-end mt-1">
                        <motion.div
                          className={`w-2 h-2 rounded-full ${schedule.isOpen ? 'bg-green-500' : 'bg-red-500'}`}
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                        <span className={`text-xs ${schedule.isOpen ? 'text-green-600' : 'text-red-600'}`}>
                          {schedule.isOpen ? 'Open' : 'Closed'}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Special Offers */}
              <motion.div 
                className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border-l-4 border-primary"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
              >
                <h5 className="font-bold text-primary mb-2">🎉 Special Offers</h5>
                <ul className="text-sm text-base-content/80 space-y-1">
                  <li>• Free delivery on orders above ৳500</li>
                  <li>• 20% off on weekend family meals</li>
                  <li>• Happy hour: 3-6 PM (10% discount)</li>
                </ul>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div 
          className="text-center mt-12"
          variants={itemVariants}
        >
          <motion.div
            className="inline-flex items-center gap-4"
            whileHover={{ scale: 1.05 }}
          >
            <motion.button
              className="btn btn-primary btn-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Order Now
            </motion.button>
            <motion.button
              className="btn btn-outline btn-primary btn-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Make Reservation
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ContactInfo;
