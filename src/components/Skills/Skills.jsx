// src/components/Skills/Skills.jsx
import React, { useEffect, useRef } from "react";
import { SkillsInfo } from "../../constants";
import { motion, useAnimation, useInView } from "framer-motion";

const SkillCard = ({ skill, index, categoryIndex }) => {
  // Calculate a different delay for each skill
  const delay = 0.05 * index + (0.1 * categoryIndex);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay, duration: 0.4 }}
      className="flex items-center space-x-3 bg-gray-800/30 hover:bg-gray-800/50 border border-gray-700/30 hover:border-purple-500/30 rounded-lg py-2.5 px-3 transition-all duration-300"
      whileHover={{
        y: -3,
        boxShadow: "0 5px 15px -3px rgba(130,69,236,0.2)",
      }}
    >
      <div className="bg-gray-800 p-1.5 rounded-md flex items-center justify-center">
        <img
          src={skill.logo}
          alt={`${skill.name} logo`}
          className="w-5 h-5 object-contain"
        />
      </div>

      <div className="flex-1">
        <span className="text-sm text-gray-200 font-medium">
          {skill.name}
        </span>

        {skill.proficiency && (
          <div className="w-full bg-gray-700/30 h-1 mt-1.5 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-purple-500/70"
              initial={{ width: 0 }}
              animate={{ width: `${skill.proficiency}%` }}
              transition={{ delay: delay + 0.2, duration: 0.8, ease: "easeOut" }}
            />
          </div>
        )}
      </div>
    </motion.div>
  );
};

const CategoryBox = ({ category, index }) => {
  return (
    <motion.div
      variants={{
        hidden: { y: 20, opacity: 0 },
        visible: {
          y: 0,
          opacity: 1,
          transition: { duration: 0.5, ease: "easeOut" }
        }
      }}
      className="backdrop-blur-sm rounded-xl border border-gray-700/30 overflow-hidden"
      style={{
        background: "rgba(23, 31, 50, 0.5)",
      }}
      whileHover={{
        y: -5,
        boxShadow: "0 15px 30px -10px rgba(30, 41, 59, 0.5)",
        borderColor: "rgba(130, 69, 236, 0.2)"
      }}
      transition={{ duration: 0.3 }}
    >
      <div className="px-5 py-5">
        <div className="flex items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-100">
            {category.title}
          </h3>
          {category.icon && (
            <img src={category.icon} alt="" className="w-4 h-4 ml-2 opacity-70" />
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
          {category.skills.map((skill, skillIndex) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              index={skillIndex}
              categoryIndex={index}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};



const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <section
      id="skills"
      ref={ref}
      className="py-24 pb-32 px-4 sm:px-[8vw] md:px-[7vw] lg:px-[8vw] font-sans relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)",
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 w-full h-full opacity-5 z-0">
        <div className="absolute top-0 left-0 right-0 h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4yIj48cGF0aCBkPSJNMzAgMzBoMzB2MzBIMzB6TTAgMGgzMHYzMEgweiIvPjwvZz48L2c+PC9zdmc+')]"></div>
      </div>

      {/* Simplified background elements */}
      <motion.div
        className="absolute -top-20 -right-20 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl"
        animate={{
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute -bottom-40 -left-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"
        animate={{
          opacity: [0.3, 0.2, 0.3],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Section Title */}
      <motion.div
        className="text-center mb-12 relative z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-white">
          SKILLS
        </h2>
        <motion.div
          className="w-24 h-1 bg-purple-500/70 mx-auto mt-4 rounded-full"
          initial={{ width: 0 }}
          animate={isInView ? { width: "6rem" } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        />

        <p className="text-gray-300 mt-5 text-base sm:text-lg max-w-2xl mx-auto">
          A collection of technical skills I've developed through projects and professional work
        </p>
      </motion.div>

      {/* Skill Categories */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 py-6 relative z-10"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 }
          }
        }}
        initial="hidden"
        animate={controls}
      >
        {SkillsInfo.map((category, index) => (
          <CategoryBox
            key={category.title}
            category={category}
            index={index}

          />
        ))}
      </motion.div>
    </section>
  );
}
export default Skills;