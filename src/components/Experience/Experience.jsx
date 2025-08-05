import React, { useState, useRef, useEffect } from "react";
import { experiences } from "../../constants";
import { motion, useAnimation, useInView, useSpring, AnimatePresence } from "framer-motion";

const DraggableCard = ({ experience, index, onClick }) => {
  // Create a random initial position within a reasonable range
  const initialX = Math.random() * 30 - 15;
  const initialY = Math.random() * 30 - 15;

  // Set up subtle floating animation
  const floatY = useSpring(0, {
    stiffness: 100,
    damping: 30
  });

  const floatX = useSpring(0, {
    stiffness: 100,
    damping: 30
  });

  // Animate floating effect
  useEffect(() => {
    let interval;

    const animateFloat = () => {
      const randomY = (Math.random() * 20) - 10;
      const randomX = (Math.random() * 20) - 10;

      floatY.set(randomY);
      floatX.set(randomX);

      interval = setTimeout(animateFloat, 3000 + Math.random() * 2000);
    };

    animateFloat();

    return () => clearTimeout(interval);
  }, [floatY, floatX]);

  return (
    <motion.div
      // Removed drag-related properties
      initial={{
        opacity: 0,
        scale: 0.8,
        x: 0,
        y: 0, // Reset initial position
      }}
      animate={{
        opacity: 1,
        scale: 1,
        rotate: [0, index % 2 === 0 ? 2 : -2, 0],
        transition: {
          rotate: {
            repeat: Infinity,
            duration: 5 + index,
            ease: "easeInOut",
          },
        },
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
        delay: index * 0.2,
      }}
      className="w-full md:w-[380px] lg:w-[420px] p-6 rounded-xl shadow-2xl border border-gray-700 backdrop-blur-md cursor-pointer h-[380px] flex flex-col"
      style={{
        background: "rgba(17, 25, 40, 0.75)",
        boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick(experience);
      }}
    >
      {/* Date Badge */}
      <div className="absolute -top-3 left-5 z-10">
        <span className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-medium px-4 py-1.5 rounded-full shadow-lg">
          {experience.date}
        </span>
      </div>

      {/* View details button */}
      <div className="absolute top-3 right-3 z-10">
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            onClick(experience);
          }}
          className="bg-gray-800/70 hover:bg-purple-700 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-medium shadow-lg border border-gray-700/50 transition-all duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          Details
        </motion.button>
      </div>

      {/* Header with Company Logo and Role */}
      <div className="flex items-start space-x-4 mt-3">
        <div className="w-16 h-16 bg-gray-800 rounded-lg overflow-hidden flex items-center justify-center border border-gray-700 shadow-lg">
          <img
            src={experience.img}
            alt={experience.company}
            className="object-cover w-full h-full"
          />
        </div>

        <div className="flex flex-col">
          <h3 className="text-xl font-semibold text-white">
            {experience.role}
          </h3>
          <h4 className="text-md text-purple-300 font-medium">
            {experience.company}
          </h4>
        </div>
      </div>

      {/* Description */}
      <p className="mt-5 text-gray-300 leading-relaxed text-sm h-[110px] line-clamp-4">{experience.desc}</p>

      {/* Skills */}
      <div className="mt-auto pt-4">
        <h5 className="font-medium text-white mb-2 text-sm">Skills:</h5>
        <div className="flex flex-wrap gap-2">
          {experience.skills.map((skill, idx) => (
            <motion.span
              key={idx}
              className="bg-gradient-to-r from-indigo-900 to-purple-900 text-gray-200 px-2 py-1 text-xs font-medium rounded-md border border-purple-700/50"
              whileHover={{
                y: -3,
                boxShadow: "0 5px 10px rgba(130,69,236,0.3)",
                scale: 1.05
              }}
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>


    </motion.div>
  );
};

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });
  const controls = useAnimation();
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (experience) => {
    setSelectedExperience(experience);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = "auto";
  };

  // Clean up the body overflow when component unmounts
  useEffect(() => {
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <section
      id="experience"
      ref={ref}
      className="py-24 pb-32 px-4 sm:px-[8vw] md:px-[7vw] lg:px-[8vw] font-sans relative overflow-hidden min-h-screen"
      style={{
        background: "linear-gradient(135deg, #111827 0%, #1e1b4b 100%)",
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 w-full h-full opacity-5 z-0">
        <div className="absolute top-0 left-0 right-0 h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1zbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4zIj48cGF0aCBkPSJNMzAgMzBoMzB2MzBIMzB6TTAgMGgzMHYzMEgweiIvPjwvZz48L2c+PC9zdmc+')]"></div>
      </div>

      {/* Animated background elements */}
      <motion.div
        className="absolute top-40 right-[15%] w-72 h-72 bg-purple-600/10 rounded-full blur-3xl"
        animate={{
          y: [0, -30, 0],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute bottom-40 left-[10%] w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl"
        animate={{
          y: [0, 40, 0],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-white/40"
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, Math.random() * 100 - 50],
            y: [0, Math.random() * 50 - 25],
            opacity: [0, 0.8, 0],
            scale: [0, 1, 0.5],
          }}
          transition={{
            duration: 8 + Math.random() * 7,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Section Title */}
      <motion.div
        className="text-center mb-16 relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-indigo-300">
          EXPERIENCE
        </h2>
        <motion.div
          className="w-40 h-1.5 bg-gradient-to-r from-[#8245ec] to-[#e338bf] mx-auto mt-4 rounded-full"
          initial={{ width: 0 }}
          animate={isInView ? { width: "10rem" } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        ></motion.div>
        <motion.p
          className="text-gray-300 mt-6 text-base sm:text-lg font-medium max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          My professional journey and the roles I have played in various organizations
        </motion.p>
      </motion.div>

      <motion.div
        className="flex flex-wrap justify-center gap-8 items-center mt-10 relative z-10"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.3 }
          }
        }}
        initial="hidden"
        animate={controls}
      >
        {experiences.map((experience, index) => (
          <DraggableCard
            key={experience.id}
            experience={experience}
            index={index}
            onClick={handleOpenModal}
          />
        ))}
      </motion.div>

      {/* Modal Container */}
      <AnimatePresence>
        {isModalOpen && selectedExperience && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/0"
            initial={{ backgroundColor: "rgba(0, 0, 0, 0)" }}
            animate={{ backgroundColor: "rgba(0, 0, 0, 0.85)" }}
            exit={{ backgroundColor: "rgba(0, 0, 0, 0)" }}
            onClick={handleCloseModal}
          >
            <motion.div
              className="bg-gray-900/95 backdrop-blur-xl rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden relative border border-gray-800"
              style={{
                scrollbarWidth: "none",
                maxHeight: "90vh", // Limit height to prevent overflow
                overflowY: "auto", // Enable scrolling for content
              }}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute top-4 right-4 z-10">
                <button
                  onClick={handleCloseModal}
                  className="bg-gray-800/50 hover:bg-purple-700 text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-300"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              <div className="flex flex-col md:flex-row h-full">
                <div className="md:w-1/3 p-6 md:p-8 relative overflow-hidden bg-gradient-to-br from-gray-900 to-black flex flex-col items-center justify-center">
                  <motion.div
                    className="w-24 h-24 bg-gray-800 rounded-lg overflow-hidden flex items-center justify-center border-2 border-gray-700 shadow-lg mb-4"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  >
                    <img
                      src={selectedExperience.img}
                      alt={selectedExperience.company}
                      className="object-cover w-full h-full"
                    />
                  </motion.div>

                  <motion.h3
                    className="text-xl font-bold text-white text-center mb-1"
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                  >
                    {selectedExperience.company}
                  </motion.h3>

                  <motion.div
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-medium px-4 py-1.5 rounded-full shadow-lg mt-2"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    {selectedExperience.date}
                  </motion.div>
                </div>

                <div style={{ scrollbarWidth: "none" }} className="md:w-2/3 p-6 md:p-8 flex flex-col overflow-y-auto max-h-screen">
                  <motion.h3
                    className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300 mb-4"
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                  >
                    {selectedExperience.role}
                  </motion.h3>

                  <motion.p
                    className="text-gray-300 mb-6 text-sm md:text-base leading-relaxed pr-2 custom-scrollbar"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    {selectedExperience.desc}
                  </motion.p>

                  {selectedExperience.type === "work" && selectedExperience.website1 && (
                    <motion.div
                      className="flex gap-x-4 m-4"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.6, duration: 0.5 }}
                    >
                      <a
                        href={selectedExperience.website1}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 px-6 rounded-xl font-medium text-center transition-all duration-300 flex items-center justify-center gap-2 hover:from-purple-700 hover:to-indigo-700"
                      >
                        Visit Website 1
                      </a>
                      {selectedExperience.website2 &&
                        <a
                          href={selectedExperience.website2}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 px-6 rounded-xl font-medium text-center transition-all duration-300 flex items-center justify-center gap-2 hover:from-purple-700 hover:to-indigo-700"
                        >
                          Visit Website 2
                        </a>}
                    </motion.div>
                  )}

                  {selectedExperience.type === "internship" && selectedExperience.certificate && (
                    <motion.div
                      className="mt-4 flex flex-col items-center"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.6, duration: 0.5 }}
                    >
                      <h4 className="text-lg font-semibold text-white mb-3">Certificate</h4>
                      <img
                        src={selectedExperience.certificate}
                        alt={`${selectedExperience.company} Certificate`}
                        className="w-72 h-auto rounded-xl shadow-lg cursor-pointer hover:scale-105 transition-transform"
                        onClick={(e) => {
                          e.stopPropagation();
                          const win = window.open(selectedExperience.certificate, "_blank");
                          win.focus();
                        }}
                      />
                    </motion.div>
                  )}

                  <motion.div
                    className="mb-6"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    <h4 className="text-lg font-semibold text-white m-3">Skills & Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedExperience.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="bg-gradient-to-r from-indigo-900 to-purple-900 text-gray-200 px-3 py-1.5 text-sm font-medium rounded-md border border-purple-700/50"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>

                  {selectedExperience.achievements && (
                    <motion.div
                      className="mt-4"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.6, duration: 0.5 }}
                    >
                      <h4 className="text-lg font-semibold text-white mb-3">Key Achievements</h4>
                      <ul className="list-disc list-inside text-gray-300 space-y-2 text-sm md:text-base">
                        {selectedExperience.achievements?.map((achievement, index) => (
                          <li key={index}>{achievement}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add this CSS for custom scrollbar */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(130, 69, 236, 0.5);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(130, 69, 236, 0.8);
        }
      `}</style>
    </section>
  );
};

export default Experience;
