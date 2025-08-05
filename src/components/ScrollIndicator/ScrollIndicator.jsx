import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const ScrollIndicator = () => {
    const [activeSection, setActiveSection] = useState("about");
    const [scrollProgress, setScrollProgress] = useState(0);

    const sections = [
        { id: "about", label: "About" },
        { id: "skills", label: "Skills" },
        { id: "experience", label: "Experience" },
        { id: "work", label: "Projects" },
        { id: "education", label: "Education" },
        { id: "contact", label: "Contact" }
    ];

    useEffect(() => {
        const handleScroll = () => {
            // Calculate scroll progress for progress bar
            const totalHeight = document.body.scrollHeight - window.innerHeight;
            const progress = (window.scrollY / totalHeight) * 100;
            setScrollProgress(progress);

            // Determine active section
            const sectionElements = sections.map(section => ({
                id: section.id,
                element: document.getElementById(section.id)
            })).filter(section => section.element);

            for (const section of sectionElements) {
                const rect = section.element.getBoundingClientRect();
                if (rect.top <= 100 && rect.bottom >= 100) {
                    setActiveSection(section.id);
                    break;
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleClick = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <motion.div
            className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
        >
            {/* Progress Bar */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-[2px] bg-gray-700 rounded-full">
                <motion.div
                    className="w-full bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"
                    style={{ height: `${scrollProgress}%` }}
                />
            </div>

            <div className="flex flex-col items-center space-y-5 relative">
                {sections.map((section) => (
                    <div key={section.id} className="relative">
                        <motion.button
                            onClick={() => handleClick(section.id)}
                            className={`w-4 h-4 rounded-full relative z-10 transition-all duration-300 ${activeSection === section.id
                                    ? "bg-gradient-to-r from-purple-500 to-pink-500 scale-125"
                                    : "bg-gray-700 hover:bg-gray-600"
                                }`}
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                        />

                        {activeSection === section.id && (
                            <motion.span
                                className="absolute -left-24 top-0 text-sm font-medium text-white bg-gray-800 px-2 py-1 rounded whitespace-nowrap"
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                            >
                                {section.label}
                            </motion.span>
                        )}
                    </div>
                ))}
            </div>
        </motion.div>
    );
};

export default ScrollIndicator;
