import React from "react";
import { motion } from "framer-motion";

const LoadingScreen = () => {
    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="text-center">
                <motion.div
                    className="w-24 h-24 mb-8 mx-auto relative"
                    initial={{ rotate: 0 }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                    <div className="absolute inset-0 rounded-full border-t-4 border-purple-500 opacity-75"></div>
                    <div className="absolute inset-0 rounded-full border-r-4 border-pink-500 opacity-75 rotate-45"></div>
                    <div className="absolute inset-0 rounded-full border-b-4 border-indigo-500 opacity-75 rotate-90"></div>
                </motion.div>

                <motion.h2
                    className="text-xl text-white font-medium"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    Loading Portfolio
                </motion.h2>

                <motion.div
                    className="w-48 h-1 bg-gray-800 rounded-full mt-4 mx-auto overflow-hidden"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2.5 }}
                >
                    <div className="h-full w-full bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 rounded-full"></div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default LoadingScreen;
