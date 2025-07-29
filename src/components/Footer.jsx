import React from 'react';
import { motion } from 'framer-motion';
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaHeart
} from 'react-icons/fa';
import QuickLinks from '../Pages/QuickLinks';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  const socialLinks = [
    { icon: FaFacebookF, href: 'https://facebook.com/tastybites', color: 'hover:text-blue-600' },
    { icon: FaInstagram, href: 'https://instagram.com/tastybites', color: 'hover:text-pink-600' },
    { icon: FaTwitter, href: 'https://twitter.com/tastybites', color: 'hover:text-blue-400' },
    { icon: FaYoutube, href: 'https://youtube.com/tastybites', color: 'hover:text-red-600' },
    { icon: FaLinkedinIn, href: 'https://linkedin.com/company/tastybites', color: 'hover:text-blue-700' }
  ];

  return (
    <motion.footer
      className="bg-base-200 text-base-content py-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4">

        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">

          {/* Brand Section */}
          <motion.div
            className="flex flex-col items-center lg:items-start"
            variants={itemVariants}
          >
            <motion.div
              className="flex items-center gap-2 mb-2"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <motion.span
                className="text-2xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}
              >
                <img src="/logo.png" alt="TastyBites Logo" className="mr-2" style={{ width: '24px', height: '24px' }} />
              </motion.span>
              <span className="text-2xl font-bold text-primary">Tasty Bites</span>
            </motion.div>
            <p className="text-sm text-base-content/70 text-center lg:text-left max-w-xs">
              Your favorite restaurant management platform bringing delicious food to your doorstep.
            </p>
          </motion.div>

          {/* Social Media Icons */}
          <motion.div
            className="flex items-center gap-3"
            variants={itemVariants}
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-10 h-10 rounded-full bg-base-100 flex items-center justify-center text-base-content/70 transition-all duration-300 ${social.color} shadow-sm hover:shadow-md`}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon className="text-sm" />
              </motion.a>
            ))}
          </motion.div>

          {/* Legal Links */}
          <motion.div
            className="flex items-center"
            variants={itemVariants}
          >
            <QuickLinks />
          </motion.div>
        </div>

        {/* Bottom Copyright */}
        <motion.div
          className="border-t border-base-content/10 mt-6 pt-4"
          variants={itemVariants}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-base-content/60">
            <motion.p
              className="flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
            >
              © {currentYear} TastyBites. All rights reserved.
            </motion.p>

            <motion.p
              className="flex items-center gap-1"
              whileHover={{ scale: 1.02 }}
            >
              Made with{' '}
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 3 }}
              >
                <FaHeart className="text-red-500 text-xs" />
              </motion.span>
              {' '}in Bangladesh
            </motion.p>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
