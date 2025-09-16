import React, { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const [status, setStatus] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault(); // Prevents the default form submission and page reload

    const form = event.target;
    const data = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: {
          'Accept': 'application/json' // Formspree requires this header
        }
      });

      if (response.ok) {
        setStatus("SUCCESS");
        // Reload the page after a short delay
        setTimeout(() => {
          window.location.reload();
        }, 2000); // Reload after 2 seconds
      } else {
        setStatus("ERROR");
      }
    } catch (error) {
      setStatus("ERROR");
    }
  };

  return (
    <section
      id="contact"
      className="py-12 md:py-20 px-4 text-white relative z-10"
    >
      <div className="container mx-auto max-w-xl md:max-w-2xl text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12 bg-clip-text text-transparent bg-gradient-to-r from-light-glow to-galaxy-blue"
        >
          Interstellar Communication
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-lg text-gray-300 mb-6 sm:mb-8 px-2"
        >
          Ready to chart a new course together? Send a transmission my way and
          let's build something amazing.
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-dark-nebula p-6 sm:p-8 rounded-xl shadow-lg border-2 border-transparent transition-all duration-300"
          action="https://formspree.io/f/xpwjegpv"
          method="POST"
          onSubmit={handleSubmit}
        >
          <div className="mb-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="w-full p-3 sm:p-4 bg-deep-space rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-galaxy-blue text-sm sm:text-base"
            />
          </div>
          <div className="mb-4">
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="w-full p-3 sm:p-4 bg-deep-space rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-galaxy-blue text-sm sm:text-base"
            />
          </div>
          <div className="mb-4">
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              className="w-full p-3 sm:p-4 bg-deep-space rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-galaxy-blue text-sm sm:text-base"
            ></textarea>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-3 sm:py-4 rounded-md text-white font-semibold transition-all duration-300 text-sm sm:text-base"
            style={{
              background:
                "linear-gradient(45deg, var(--color-star-pink), var(--color-galaxy-blue))",
              boxShadow:
                "0 0 10px var(--color-star-pink), 0 0 20px var(--color-galaxy-blue)",
            }}
          >
            Send Transmission
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;