import React, { useState, useEffect } from "react";
import { projects } from "../../constants";
import { motion, AnimatePresence } from "framer-motion";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = "auto";
  };

  useEffect(() => {
    let interval;
    if (isModalOpen && selectedProject) {
      interval = setInterval(() => {
        setSelectedImageIndex((prevIndex) =>
          (prevIndex + 1) % selectedProject.images.length
        );
      }, 3000); // Change image every 3 seconds
    }
    return () => clearInterval(interval);
  }, [isModalOpen, selectedProject]);

  const handleNextImage = () => {
    setSelectedImageIndex((prevIndex) =>
      (prevIndex + 1) % selectedProject.images.length
    );
  };

  const handlePrevImage = () => {
    setSelectedImageIndex((prevIndex) =>
      (prevIndex - 1 + selectedProject.images.length) %
      selectedProject.images.length
    );
  };

  // Clean up the body overflow when component unmounts
  useEffect(() => {
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <section
      id="work"
      className="py-24 pb-32 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans relative"
      style={{
        background: "linear-gradient(145deg, #0f172a 0%, #1e1b4b 100%)",
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 w-full h-full opacity-5 z-0">
        <div className="absolute top-0 left-0 right-0 h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48ZyBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9Ii4xIj48cGF0aCBkPSJNMCAwaDYwdjYwSDB6Ii8+PC9nPjxwYXRoIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xNSIgc3Ryb2tlLXdpZHRoPSIuNSIgZD0iTTYwIDBoLTl2OW05LTlINDV2OW05LTlIMzB2OW05LTlIMTVIOU00NSBIM1YxNWg2TTMgMTVWOWg2TTMgMTVoNk0zIDE1djZNMyAzMGg2TTMgMzB2LTlNMyAzMHY5TTMgMzBoMTVNMTggMzB2LTlNMTggMzB2OW0wLTloMTVtMCAwdi05bTAgOXY5bTAtOWgxNU02MCAxNWgtNm02IDBoLTltOSAwaC0xNW05IDBoLTE1TTYwIDE1djZtMC02VjltMCAxNXY2bTAtNnY5bTAtOWgtNm02IDBoLTltOSAwaC0xNW05IDBoLTE1TTYwIDQ1aC02bTYgMGgtOW05IDBoLTE1TTMwIDQ1di05TTMwIDQ1djlNMzAgNDVoLTE1bTAgMHYtOW0wIDl2OW0wLTloLTZtNiAwSDNNNjAgNjBoLTl2LTltOSA5SDQ1di05bTkgOUgzMHYtOW05IDlIMTVNMTUgNjB2LTltMCA5SDl2LTltNiA5SDN2LTltNiAwSDN2LTltNiAwSDN2LTE1bTYgMEgzdi0xNSIvPjwvZz48L3N2Zz4=')]"></div>
      </div>

      {/* Section Title */}
      <motion.div
        className="text-center mb-16 relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300">
          PROJECTS
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-[#8245ec] to-[#e338bf] mx-auto mt-4 rounded-full"></div>
        <p className="text-gray-300 mt-6 text-lg font-medium max-w-2xl mx-auto leading-relaxed">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies
        </p>
      </motion.div>

      {/* Projects Grid */}
      <motion.div
        className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            onClick={() => handleOpenModal(project)}
            className="backdrop-blur-lg rounded-xl overflow-hidden cursor-pointer group transition-all duration-500 border border-gray-800"
            style={{
              background: "rgba(17, 25, 40, 0.7)",
              boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.2)",
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{
              y: -10,
              boxShadow: "0 15px 30px rgba(130, 69, 236, 0.3)",
              borderColor: "rgba(130, 69, 236, 0.4)",
            }}
          >
            <div className="relative overflow-hidden">
              <img
                src={project.images[0]}
                alt={project.title}
                className="w-full h-52 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-medium">View Details</span>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-gray-400 mb-4 line-clamp-3 text-sm leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gradient-to-r from-indigo-900/40 to-purple-900/40 text-xs font-medium text-purple-300 rounded-full px-3 py-1 border border-purple-800/30"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="bg-gray-800/50 text-xs font-medium text-gray-400 rounded-full px-3 py-1">
                    +{project.tags.length - 3}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Modal Container */}
      <AnimatePresence>
        {isModalOpen && selectedProject && (
          <motion.div
            style={{
              scrollbarWidth: "none",
              maxHeight: "100vh", // Limit height to prevent overflow
              overflowY: "auto", // Enable scrolling for content
            }}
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
                padding: "1rem", // Add padding for small screens
                width: "95%", // Adjust width for small screens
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
                <div className="md:w-1/2 p-6 md:p-8 relative overflow-hidden bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
                  <motion.img
                    src={selectedProject.images[selectedImageIndex]}
                    alt={selectedProject.title}
                    className="w-full h-[400px] rounded-lg shadow-lg object-cover" // Increased height
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  />
                  <div className="absolute inset-0 flex justify-between items-center px-4">
                    <button
                      onClick={handlePrevImage}
                      className="bg-gray-800/50 hover:bg-purple-700 text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-300"
                    >
                      {/* Left Arrow */}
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
                        <polyline points="15 18 9 12 15 6"></polyline>
                      </svg>
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="bg-gray-800/50 hover:bg-purple-700 text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-300"
                    >
                      {/* Right Arrow */}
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
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="md:w-1/2 p-6 md:p-8 flex flex-col h-full">
                  <motion.h3
                    className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300 mb-4"
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                  >
                    {selectedProject.title}
                  </motion.h3>

                  <motion.p
                    className="text-gray-300 mb-6 text-sm md:text-base leading-relaxed overflow-y-auto max-h-48 pr-2 custom-scrollbar"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    {selectedProject.description}
                  </motion.p>

                  <motion.div
                    className="flex flex-wrap gap-2 mb-8"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    {selectedProject.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-gradient-to-r from-indigo-900/40 to-purple-900/40 text-xs font-medium text-purple-300 rounded-full px-3 py-1 border border-purple-800/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </motion.div>

                  <motion.div
                    className="flex gap-4 mt-auto"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                  >

                    <a
                      href={selectedProject.webapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-3 rounded-xl font-medium text-center transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                      </svg>
                      View Live
                    </a>
                  </motion.div>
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

export default Work;
