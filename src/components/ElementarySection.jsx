// src/components/ElementarySection.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaBook } from "react-icons/fa";
import IMG_VASANTHA from "../assets/elementary-1.jpg";
import "./ElementarySection.css";

const fadeInLeft = {
  offscreen: { opacity: 0, x: -60 },
  onscreen: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.2, 0.9, 0.2, 1] },
  },
};

const fadeInRight = {
  offscreen: { opacity: 0, x: 60 },
  onscreen: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.2, 0.9, 0.2, 1] },
  },
};

const fadeInUp = {
  offscreen: { opacity: 0, y: 40 },
  onscreen: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.2, 0.9, 0.2, 1] },
  },
};

export default function ElementarySection() {
  const environments = [
    "Mathematics",
    "Language",
    "Science, Geography and History",
    "Arts",
  ];

  return (
    <>
      {/* TOP: image left, text right */}
      <section className="elem-section">
        <div className="elem-container">
          {/* Image */}
          <motion.div
            className="elem-col elem-col--image"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInLeft}
          >
           <img src={IMG_VASANTHA} alt="Pundit Singri" />
          </motion.div>

          {/* Text */}
          <motion.div
            className="elem-col elem-col--text"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInRight}
          >
            <p className="elem-text">
              The Elementary program at CREAA is for students between the age
              group of six to twelve years. This is the time when students need
              to be guided to channelize their curiosity to learn through
              exploration, orientation, imagination, repetition, precision and
              communication.
            </p>
            <p className="elem-text">
              The Elementary lessons and materials are multi-sensory, dramatic,
              and impressionistic in nature. They are meant to ignite the
              imagination and curiosity of young students. The Elementary
              Montessori Curriculum is dually thematic and integrated. This kind
              of curriculum helps to merge different subjects like Physics,
              Geography and History. This is a study of the physical universe
              along with Biology and Chemistry, which belong to the world of
              Nature and human experiences. With the Elementary Montessori
              Curriculum, each lesson in turn leads to multiple new lessons.
            </p>
          </motion.div>
        </div>
      </section>

      {/* BOTTOM: heading + list */}
      <section className="elem-section elem-section--env">
        <motion.div
          className="elem-env-container"
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
        >
          <h2 className="elem-env-heading">
            The four primary environments in a Montessori classroom are:
          </h2>

          <ul className="elem-env-list">
            {environments.map((item) => (
              <li key={item} className="elem-env-item">
                <span className="elem-env-icon" aria-hidden="true">
                  <FaBook />
                </span>
                <span className="elem-env-text">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </section>
    </>
  );
}
