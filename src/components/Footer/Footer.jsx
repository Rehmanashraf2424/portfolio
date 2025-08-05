import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
  FaGithub,
  FaHeart,
} from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const fadeInUpVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Experience", id: "experience" },
    { name: "Projects", id: "work" },
    { name: "Education", id: "education" },
    { name: "Contact", id: "contact" },
  ];

  const socialLinks = [
    {
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/muhammad-rehman-ashraf-080671270/",
      label: "LinkedIn",
    },
    {
      icon: <FaGithub />,
      link: "https://github.com/Rehmanashraf2424",
      label: "GitHub",
    },

    {
      icon: <FaInstagram />,
      link: "https://www.instagram.com/rehmanashraf42?igsh=YzljYTk1ODg3Zg==",
      label: "Instagram",
    },
  ];

  return (
    <footer
      className="text-white relative overflow-hidden py-12 px-[12vw] md:px-[7vw] lg:px-[20vw]"
      style={{
        background: "linear-gradient(to bottom, #0f172a, #020617)",
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 w-full h-full opacity-5">
        <div className="absolute top-0 left-0 right-0 h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4yIj48cGF0aCBkPSJNMzAgMzBoMzB2MzBIMzB6TTAgMGgzMHYzMEgweiIvPjwvZz48L2c+PC9zdmc+')]"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-8 pb-8 border-b border-gray-800">
          {/* Left Column - Logo and Description */}
          <motion.div
            className="flex flex-col items-center md:items-start"
            initial="hidden"
            animate="visible"
            variants={fadeInUpVariant}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300 mb-3">
              Muhammad Rehman Ashraf
            </h2>
            <p className="text-gray-400 text-sm text-center md:text-left">
              A passionate full-stack developer dedicated to creating impactful web experiences and innovative solutions.
            </p>
          </motion.div>

          {/* Middle Column - Quick Links */}
          <motion.div
            className="flex flex-col items-center"
            initial="hidden"
            animate="visible"
            variants={fadeInUpVariant}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <nav className="flex flex-col items-center space-y-2">
              {quickLinks.map((item, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleScroll(item.id)}
                  className="text-gray-400 hover:text-purple-400 transition-colors duration-300 text-sm"
                  whileHover={{ scale: 1.05, x: 5 }}
                >
                  {item.name}
                </motion.button>
              ))}
            </nav>
          </motion.div>

          {/* Right Column - Social Media */}
          <motion.div
            className="flex flex-col items-center md:items-end"
            initial="hidden"
            animate="visible"
            variants={fadeInUpVariant}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold text-white mb-4">Connect With Me</h3>
            <div className="flex space-x-4">
              {socialLinks.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 text-gray-400 hover:text-white p-2.5 rounded-full hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 transition-all duration-300"
                  aria-label={item.label}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          className="text-center pt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <p className="text-sm text-gray-500 flex items-center justify-center">
            © {currentYear} Rehman Ashraf. All rights reserved. Made with{" "}
            <FaHeart className="text-pink-500 mx-1 inline-block animate-pulse" /> .
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
