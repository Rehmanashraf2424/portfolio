import React from 'react';
import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';
import profileImage from '../../assets/personal_pic-doit.pk.jpg';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
const About = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 }
    }
  };

  const staggerChildren = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const downloadResume = () => {
    window.open(
      "https://docs.google.com/document/d/1FYENnvUVzXDpvyIeuCmvfcnvrvQ18qGQ/edit?usp=drive_link&ouid=105386922423059306931&rtpof=true&sd=true",
      "_blank"
    );
  };

  return (
    <section
      id="about"
      className="py-16 px-[7vw] md:px-[7vw] lg:px-[8vw] font-sans relative min-h-screen flex items-center"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)",
      }}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-full opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4yIj48cGF0aCBkPSJNMzAgMzBoMzB2MzBIMzB6TTAgMGgzMHYzMEgweiIvPjwvZz48L2c+PC9zdmc+')]"></div>
        <motion.div
          className="absolute -top-20 -right-20 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.2, 0.4],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-12">
          {/* Left Side - Text Content */}
          <motion.div
            className="w-full lg:w-1/2 text-center lg:text-left"
            initial="hidden"
            animate="visible"
            variants={staggerChildren}
          >
            {/* Greeting */}
            <motion.div variants={fadeInUp}>
              <span className="inline-block py-1 px-3 bg-gradient-to-r from-purple-900/40 to-indigo-900/40 text-purple-300 text-sm font-medium rounded-full mb-4 border border-purple-700/30">
                👋 Hello there, welcome to my portfolio
              </span>
            </motion.div>

            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight"
              variants={fadeInUp}
            >
              Hi, I am
            </motion.h1>

            {/* Name */}
            <motion.h2
              className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 leading-tight bg-gradient-to-r from-purple-400 to-pink-300 text-transparent bg-clip-text"
              variants={fadeInUp}
            >
              Muhammad Rehman Ashraf
            </motion.h2>

            {/* Skills Heading with Typing Effect */}
            <motion.h3
              className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 text-white leading-tight flex items-center justify-center lg:justify-start flex-wrap"
              variants={fadeInUp}
            >
              <span className="mr-2">I am a</span>
              <span className="text-purple-400">
                <ReactTypingEffect
                  text={["Fullstack Developer"]}
                  speed={100}
                  eraseSpeed={50}
                  typingDelay={500}
                  eraseDelay={2000}
                  cursorRenderer={(cursor) => (
                    <span className="text-pink-400">{cursor}</span>
                  )}
                />
              </span>
            </motion.h3>

            {/* About Me Paragraph */}
            <motion.p
              className="text-base sm:text-lg text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0"
              variants={fadeInUp}
            >
              I am a full-stack developer with over 1 years of hands-on
              experience in building scalable and high-performance web
              applications. Proficient in both frontend and backend development,
              I specialize in the MERN stack, Next.js, and NestJS, crafting
              seamless user experiences and robust backend systems with modern
              web technologies.
            </motion.p>

            {/* Call to Action Buttons */}
            <motion.div
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
              variants={fadeInUp}
            >
              <motion.button
                onClick={downloadResume}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-lg hover:shadow-purple-500/25 flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                DOWNLOAD CV
              </motion.button>

              <motion.a
                href="https://wa.me/923090247023" // replace with your WhatsApp number in international format
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 rounded-full bg-gray-800 border border-purple-500/30 text-white font-semibold hover:bg-gray-700 flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <i className="fab fa-whatsapp text-xl"></i>
                Contact ME
              </motion.a>
            </motion.div>

            {/* Social Media Icons */}
            <motion.div
              className="mt-10 flex justify-center lg:justify-start gap-4"
              variants={fadeInUp}
            >
              {[
                { icon: FaGithub, url: "https://github.com/Rehmanashraf2424" },
                {
                  icon: FaLinkedin,
                  url: "https://www.linkedin.com/in/muhammad-rehman-ashraf-080671270/",
                },

                {
                  icon: FaInstagram,
                  url: "https://www.instagram.com/rehmanashraf42?igsh=YzljYTk1ODg3Zg==",
                },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-800 z-40 flex items-center justify-center text-white hover:text-white hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 transition-all duration-300"
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {/* <i className={`fab fa-${social.icon}`}></i> */}
                  {React.createElement(social.icon)}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - Profile Image */}
          <motion.div
            className="w-full lg:w-1/2 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              {/* Animated Background Circle */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 blur-md"
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <Tilt
                className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 relative"
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                perspective={1000}
                scale={1.05}
                transitionSpeed={1000}
                gyroscope={true}
              >
                {/* Profile Image */}
                <motion.div
                  className="w-full h-full rounded-full border-4 border-purple-500/30 p-2 backdrop-blur-sm bg-gray-900/40 overflow-hidden"
                  whileHover={{ boxShadow: "0 0 40px rgba(130,69,236,0.4)" }}
                >
                  <img
                    src={profileImage}
                    alt="Rehamn Ashraf"
                    loading="lazy"
                    className="w-full h-full rounded-full object-cover"
                  />
                </motion.div>

                {/* Decorative Elements */}
                <motion.div
                  className="absolute -top-4 -right-4 w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white text-lg font-bold shadow-lg"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  👨‍💻
                </motion.div>

                <motion.div
                  className="absolute -bottom-2 -left-2 w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white text-lg font-bold shadow-lg"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                >
                  🚀
                </motion.div>
              </Tilt>

              {/* Experience Badge */}
              <motion.div
                className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-full shadow-lg"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
              >
                <span className="font-bold">1+ Years Experience</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
