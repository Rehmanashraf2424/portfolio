import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";

const Contact = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [formValues, setFormValues] = useState({
    user_email: "",
    user_name: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues(prev => ({ ...prev, [name]: value }));
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
        "service_axbtt7a",  // Replace with your EmailJS Service ID
        "template_1ziboq3",  // Replace with your EmailJS Template ID
        form.current,
        "Rz7W9pVF0HdDryNNL"  // Replace with your EmailJS Public Key
      )
      .then(
        () => {
          setIsSending(false);
          setFormValues({
            user_email: "",
            user_name: "",
            subject: "",
            message: ""
          });
          toast.success("Message sent successfully! I'll get back to you soon.", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
            icon: "🚀"
          });
        },
        (error) => {
          console.error("Error sending message:", error);
          setIsSending(false);
          toast.error("Failed to send message. Please try again.", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
        }
      );
  };

  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-24 pb-32 px-[12vw] md:px-[7vw] lg:px-[20vw] relative"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)",
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 w-full h-full opacity-5 z-0">
        <div className="absolute top-0 left-0 right-0 h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4yIj48cGF0aCBkPSJNMCAwaDYwTDMwIDYwSDB6Ii8+PC9nPjwvZz48L3N2Zz4=')]"></div>
      </div>

      {/* Toast Container */}
      <ToastContainer />

      {/* Section Title */}
      <motion.div
        className="text-center mb-16 relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300">
          CONTACT
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-[#8245ec] to-[#e338bf] mx-auto mt-4 rounded-full"></div>
        <p className="text-gray-300 mt-6 text-lg font-medium max-w-2xl mx-auto leading-relaxed">
          I'd love to hear from you—reach out for any opportunities or questions!
        </p>
      </motion.div>

      {/* Contact Form */}
      <motion.div
        className="w-full max-w-md relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="backdrop-blur-lg rounded-xl border border-gray-700 overflow-hidden shadow-2xl"
          style={{
            background: "rgba(17, 25, 40, 0.75)",
            boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)"
          }}
        >
          <div className="p-8">
            <h3 className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300 text-center mb-6">
              Let's Connect
            </h3>

            <form ref={form} onSubmit={sendEmail} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm text-gray-300 font-medium">Your Email</label>
                <motion.div
                  className="relative"
                  whileTap={{ scale: 0.995 }}
                >
                  <input
                    type="email"
                    name="user_email"
                    value={formValues.user_email}
                    onChange={handleChange}
                    required
                    className="w-full p-3 rounded-lg bg-gray-800/50 text-white border border-gray-700 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500/50 transition-all duration-300"
                    placeholder="email@example.com"
                  />
                  <div className="absolute inset-0 rounded-lg pointer-events-none transition-opacity duration-300 opacity-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 group-focus-within:opacity-100"></div>
                </motion.div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-300 font-medium">Your Name</label>
                <motion.input
                  type="text"
                  name="user_name"
                  value={formValues.user_name}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-lg bg-gray-800/50 text-white border border-gray-700 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500/50 transition-all duration-300"
                  placeholder="John Doe"
                  whileTap={{ scale: 0.995 }}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-300 font-medium">Subject</label>
                <motion.input
                  type="text"
                  name="subject"
                  value={formValues.subject}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-lg bg-gray-800/50 text-white border border-gray-700 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500/50 transition-all duration-300"
                  placeholder="Project Opportunity"
                  whileTap={{ scale: 0.995 }}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-300 font-medium">Message</label>
                <motion.textarea
                  name="message"
                  value={formValues.message}
                  onChange={handleChange}
                  rows="4"
                  required
                  className="w-full p-3 rounded-lg bg-gray-800/50 text-white border border-gray-700 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500/50 transition-all duration-300 resize-none"
                  placeholder="Hi, I'd like to talk about..."
                  whileTap={{ scale: 0.995 }}
                />
              </div>

              {/* Send Button */}
              <motion.button
                type="submit"
                className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-3 px-6 text-white font-semibold rounded-lg transition-all duration-300 flex items-center justify-center shadow-md hover:shadow-purple-500/25"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSending}
              >
                {isSending ? (
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : null}
                {isSending ? "Sending..." : "Send Message"}
              </motion.button>
            </form>

            {/* Alternative Contact Methods */}
            <div className="mt-8 border-t border-gray-700 pt-6">
              <h4 className="text-sm font-medium text-gray-300 mb-3">Or reach me directly at:</h4>
              <div className="flex items-center space-x-2 text-gray-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:zeeshanzia1270@gmail.com" className="text-sm hover:text-purple-400 transition-colors">zeeshanzia1270@gmail.com</a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
