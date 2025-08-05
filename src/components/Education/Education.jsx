import React, { useRef, useEffect } from "react";
import { education } from "../../constants";
import { motion, useAnimation, useInView, useSpring } from "framer-motion";

const DraggableCard = ({ edu, index }) => {
  // Create a random initial position within a reasonable range
  const initialX = Math.random() * 30 - 15;
  const initialY = Math.random() * 30 - 15;

  // Set up subtle floating animation
  const floatY = useSpring(0, {
    stiffness: 100,
    damping: 30,
  });

  const floatX = useSpring(0, {
    stiffness: 100,
    damping: 30,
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
      drag
      dragConstraints={{ left: -100, right: 100, top: -50, bottom: 50 }}
      dragElastic={0.7}
      whileDrag={{ scale: 1.05, zIndex: 20 }}
      initial={{
        opacity: 0,
        scale: 0.8,
        x: initialX,
        y: initialY,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        x: floatX,
        y: floatY,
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
      className="w-full md:w-[320px] lg:w-[340px] p-5 rounded-xl shadow-lg border border-gray-700/50 backdrop-blur-md cursor-grab active:cursor-grabbing h-[280px] flex flex-col"
      style={{
        background: "rgba(17, 25, 40, 0.75)",
        boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.2)",
      }}
    >
      {/* Date Badge */}
      <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-10">
        <span className="bg-indigo-900/80 text-white text-xs font-medium px-3 py-1 rounded-full border border-indigo-700/50">
          {edu.date}
        </span>
      </div>

      {/* School Logo and Degree */}
      <div className="flex flex-col items-center text-center mt-3 flex-grow">
        <div className="w-20 h-20 bg-gray-800 rounded-full overflow-hidden flex items-center justify-center border-2 border-gray-700/50 mb-4">
          <img
            src={edu.img}
            alt={edu.school}
            className="object-cover w-full h-full"
          />
        </div>

        <h3 className="text-lg font-semibold text-white mb-1">{edu.degree}</h3>
        <h4 className="text-sm text-purple-300 font-medium">{edu.school}</h4>
        <h4 className="text-sm text-purple-300 font-medium"> Grade: {edu.grade}</h4>
        {/* <h4 className="text-sm text-purple-300 font-medium">{edu.desc}</h4> */}
      </div>
    </motion.div>
  );
};

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <section
      id="education"
      ref={ref}
      className="py-24 pb-32 px-4 sm:px-[8vw] md:px-[7vw] lg:px-[8vw] font-sans relative overflow-hidden min-h-screen"
      style={{
        background: "linear-gradient(135deg, #1a103d 0%, #0f172a 100%)",
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 w-full h-full opacity-5 z-0">
        <div className="absolute top-0 left-0 right-0 h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4yIj48cGF0aCBkPSJNMCAwaDYwTDMwIDYwSDB6Ii8+PC9nPjwvZz48L3N2Zz4=')]"></div>
      </div>

      {/* Animated background elements */}
      <motion.div
        className="absolute top-40 right-[15%] w-72 h-72 bg-purple-600/10 rounded-full blur-3xl"
        animate={{
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-40 left-[10%] w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl"
        animate={{
          opacity: [0.3, 0.2, 0.3],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Section Title */}
      <motion.div
        className="text-center mb-16 relative z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-white">
          EDUCATION
        </h2>
        <motion.div
          className="w-24 h-1 bg-purple-500/70 mx-auto mt-4 rounded-full"
          initial={{ width: 0 }}
          animate={isInView ? { width: "6rem" } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        />
        <motion.p
          className="text-gray-300 mt-5 text-base sm:text-lg max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          My educational journey and academic qualifications

        </motion.p>
      </motion.div>

      {/* Floating Draggable Cards */}
      <motion.div
        className="flex flex-wrap justify-center gap-6 md:gap-8 items-center mt-10 relative z-10"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
          },
        }}
        initial="hidden"
        animate={controls}
      >
        {education.map((edu, index) => (
          <DraggableCard key={edu.id} edu={edu} index={index} />
        ))}
      </motion.div>


    </section>
  );
};

export default Education;
