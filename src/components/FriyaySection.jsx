import React from "react";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import "./FriyaySection.css";

export default function FriyaySection() {
  const items = [
    "Customised Learning",
    "Personalised Education",
    "Problem/Project Based Learning",
    "Collaborative Learning",
    "Experiential Learning",
    "Technology Enabled Learning",
    "Differential Assessments",
    "Fun & Frolic Fridays",
  ];

  return (
    <section className="friyay-section">
      <div className="friyay-container">
        
        {/* LEFT SIDE */}
        <motion.div
          className="friyay-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="friyay-title">FRIYAY ®</h2>

          <ul className="friyay-list">
            {items.map((item, idx) => (
              <li key={idx}>
                <FaCheckCircle className="check-icon" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* RIGHT SIDE: YOUTUBE AUTOPLAY */}
        <motion.div
          className="friyay-video"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="video-wrapper">
            <iframe
              src="https://www.youtube.com/embed/ahc3hI0h3vE?autoplay=1&mute=1&controls=0&loop=1&playlist=ahc3hI0h3vE"
              title="FRIYAY TED Talk"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
