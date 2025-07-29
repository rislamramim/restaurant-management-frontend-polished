import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaShieldAlt, FaFileContract, FaInfoCircle } from 'react-icons/fa';

const QuickLinks = () => {
  const [activeModal, setActiveModal] = useState(null);

  const links = [
    {
      id: 'about',
      name: 'About Us',
      icon: FaInfoCircle,
      title: 'About TastyBites',
      content: `
        <div class="space-y-4">
          <p>Welcome to <strong>TastyBites</strong> - your premier destination for delicious food from around the world!</p>
          
          <h4 class="text-lg font-bold text-primary">Our Story</h4>
          <p>Founded in 2025, TastyBites began as a small family restaurant with a big dream: to bring authentic flavors from different cultures to food lovers everywhere. Today, we've grown into a comprehensive food management platform that connects food enthusiasts, home chefs, and restaurants.</p>
          
          <h4 class="text-lg font-bold text-primary">Our Mission</h4>
          <p>To create a community where food lovers can discover, share, and enjoy amazing culinary experiences while supporting local chefs and restaurants.</p>
          
          <h4 class="text-lg font-bold text-primary">What We Offer</h4>
          <ul class="list-disc list-inside space-y-1">
            <li>Curated selection of authentic dishes from local and international cuisines</li>
            <li>Platform for home chefs to showcase their culinary skills</li>
            <li>Easy ordering system with reliable delivery</li>
            <li>Community-driven food discovery and reviews</li>
            <li>Fresh ingredients and quality assurance</li>
          </ul>
          
          <h4 class="text-lg font-bold text-primary">Our Values</h4>
          <ul class="list-disc list-inside space-y-1">
            <li><strong>Quality:</strong> We never compromise on the quality of food and service</li>
            <li><strong>Community:</strong> Building connections through shared love of food</li>
            <li><strong>Innovation:</strong> Continuously improving our platform and services</li>
            <li><strong>Sustainability:</strong> Supporting local businesses and eco-friendly practices</li>
          </ul>
        </div>
      `
    },
    {
      id: 'privacy',
      name: 'Privacy Policy',
      icon: FaShieldAlt,
      title: 'Privacy Policy',
      content: `
        <div class="space-y-4">
          <p><strong>Last updated:</strong> January 2025</p>
          
          <h4 class="text-lg font-bold text-primary">Information We Collect</h4>
          <ul class="list-disc list-inside space-y-1">
            <li><strong>Personal Information:</strong> Name, email address, phone number, delivery address</li>
            <li><strong>Account Information:</strong> Username, password, profile picture</li>
            <li><strong>Order Information:</strong> Food preferences, order history, payment details</li>
            <li><strong>Usage Data:</strong> How you interact with our platform, device information</li>
          </ul>
          
          <h4 class="text-lg font-bold text-primary">How We Use Your Information</h4>
          <ul class="list-disc list-inside space-y-1">
            <li>Process and fulfill your food orders</li>
            <li>Communicate about your orders and account</li>
            <li>Improve our services and user experience</li>
            <li>Send promotional offers (with your consent)</li>
            <li>Ensure platform security and prevent fraud</li>
          </ul>
          
          <h4 class="text-lg font-bold text-primary">Information Sharing</h4>
          <p>We do not sell, trade, or rent your personal information to third parties. We may share information with:</p>
          <ul class="list-disc list-inside space-y-1">
            <li>Restaurant partners to fulfill your orders</li>
            <li>Delivery partners for order fulfillment</li>
            <li>Payment processors for transaction processing</li>
            <li>Legal authorities when required by law</li>
          </ul>
          
          <h4 class="text-lg font-bold text-primary">Data Security</h4>
          <p>We implement industry-standard security measures to protect your personal information, including encryption, secure servers, and regular security audits.</p>
          
          <h4 class="text-lg font-bold text-primary">Your Rights</h4>
          <ul class="list-disc list-inside space-y-1">
            <li>Access and update your personal information</li>
            <li>Delete your account and associated data</li>
            <li>Opt-out of marketing communications</li>
            <li>Request data portability</li>
          </ul>
          
          <h4 class="text-lg font-bold text-primary">Contact Us</h4>
          <p>If you have questions about this Privacy Policy, contact us at: <strong>privacy@tastybites.com</strong></p>
        </div>
      `
    },
    {
      id: 'terms',
      name: 'Terms of Service',
      icon: FaFileContract,
      title: 'Terms of Service',
      content: `
        <div class="space-y-4">
          <p><strong>Last updated:</strong> January 2025</p>
          
          <h4 class="text-lg font-bold text-primary">Acceptance of Terms</h4>
          <p>By accessing and using TastyBites, you accept and agree to be bound by the terms and provision of this agreement.</p>
          
          <h4 class="text-lg font-bold text-primary">User Accounts</h4>
          <ul class="list-disc list-inside space-y-1">
            <li>You must provide accurate and complete information when creating an account</li>
            <li>You are responsible for maintaining the security of your account</li>
            <li>You must be at least 18 years old to use our services</li>
            <li>One person may not maintain multiple accounts</li>
          </ul>
          
          <h4 class="text-lg font-bold text-primary">Food Orders and Payments</h4>
          <ul class="list-disc list-inside space-y-1">
            <li>All orders are subject to availability and confirmation</li>
            <li>Prices are subject to change without notice</li>
            <li>Payment is required at the time of order placement</li>
            <li>We accept major credit cards and digital payment methods</li>
          </ul>
          
          <h4 class="text-lg font-bold text-primary">Delivery and Cancellation</h4>
          <ul class="list-disc list-inside space-y-1">
            <li>Delivery times are estimates and may vary</li>
            <li>Orders can be cancelled within 5 minutes of placement</li>
            <li>Refunds for cancelled orders will be processed within 3-5 business days</li>
            <li>We are not liable for delays due to weather or traffic conditions</li>
          </ul>
          
          <h4 class="text-lg font-bold text-primary">User Conduct</h4>
          <p>You agree not to:</p>
          <ul class="list-disc list-inside space-y-1">
            <li>Use the service for any unlawful purpose</li>
            <li>Post false or misleading reviews</li>
            <li>Interfere with the proper functioning of the platform</li>
            <li>Attempt to gain unauthorized access to other user accounts</li>
          </ul>
          
          <h4 class="text-lg font-bold text-primary">Limitation of Liability</h4>
          <p>TastyBites shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service.</p>
          
          <h4 class="text-lg font-bold text-primary">Changes to Terms</h4>
          <p>We reserve the right to modify these terms at any time. Continued use of the service constitutes acceptance of modified terms.</p>
          
          <h4 class="text-lg font-bold text-primary">Contact Information</h4>
          <p>For questions about these Terms of Service, contact us at: <strong>legal@tastybites.com</strong></p>
        </div>
      `
    }
  ];

  const openModal = (linkId) => {
    setActiveModal(linkId);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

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
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      transition: {
        duration: 0.2
      }
    }
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  return (
    <>
      {/* Quick Links */}
      <div className="flex flex-wrap gap-4 justify-center">
        {links.map((link) => (
          <motion.button
            key={link.id}
            onClick={() => openModal(link.id)}
            className="flex items-center gap-2 px-4 py-2 bg-base-100 hover:bg-primary hover:text-white rounded-lg shadow-md transition-all duration-300 group"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <link.icon className="text-sm group-hover:rotate-12 transition-transform duration-300" />
            {link.name}
          </motion.button>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={closeModal}
            />

            {/* Modal Content */}
            <motion.div
              className="relative bg-base-100 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-base-300 bg-gradient-to-r from-primary/10 to-secondary/10">
                <div className="flex items-center gap-3">
                  {links.find(link => link.id === activeModal)?.icon && (
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      {React.createElement(links.find(link => link.id === activeModal).icon, {
                        className: "text-primary"
                      })}
                    </div>
                  )}
                  <h2 className="text-2xl font-bold text-primary">
                    {links.find(link => link.id === activeModal)?.title}
                  </h2>
                </div>
                <motion.button
                  onClick={closeModal}
                  className="btn btn-circle btn-ghost"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaTimes />
                </motion.button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto max-h-[60vh]">
                <div 
                  className="prose prose-sm max-w-none text-base-content"
                  dangerouslySetInnerHTML={{ 
                    __html: links.find(link => link.id === activeModal)?.content 
                  }}
                />
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3 p-6 border-t border-base-300 bg-base-50">
                <motion.button
                  onClick={closeModal}
                  className="btn btn-primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Got it!
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default QuickLinks;
