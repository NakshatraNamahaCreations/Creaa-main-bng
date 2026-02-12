// src/components/WhyCreaaSection.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  FaHandPointRight,
  FaBookReader,
  FaUserGraduate,
  FaBookOpen,
  FaPhoneAlt,
} from "react-icons/fa";
import "./WhyCreaaSection.css";

import IMG_STAFF from "../assets/allstaff.jpeg";
import IMG_KIDS from "../assets/Day-Care.jpg";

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
  onscreen: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.08,
      ease: [0.2, 0.9, 0.2, 1],
    },
  }),
};

export default function WhyCreaaSection() {
  const offerings = [
    "Montessori Approach (Follow the Child)",
    "Student Centric – Activity Based Learning",
    "FRIYAY Based Learning (Fun & Forlic Fridays)",
    "Single Section Classroom for Each Grade",
    "Individualised Consideration",
    "Adpative Taxonomy & Pedagogy",
    "Value & Theme Based Education",
  ];

  const highlightCards = [
    {
      title: "MONTESSORI APPROACH",
      icon: <FaBookReader />,
      colorClass: "highlight--orange",
      variant: "left",
    },
    {
      title: "STUDENT CENTRIC – ACTIVITY BASED LEARNING",
      icon: <FaUserGraduate />,
      colorClass: "highlight--yellow",
      variant: "up",
    },
    {
      title: "FRIYAY BASED LEARNING",
      icon: <FaBookOpen />,
      colorClass: "highlight--yellow-dark",
      variant: "down",
    },
    {
      title: "AFFORDABLE FEE STRUCTURE",
      icon: <FaPhoneAlt />,
      colorClass: "highlight--green",
      variant: "right",
    },
  ];

  return (
    <>
      {/* TOP SECTION */}
      <section className="whycreaa-section">
        <div className="whycreaa-container">
          <motion.div
            className="whycreaa-col whycreaa-col--images"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInLeft}
          >
            <img
              src={IMG_STAFF}
              alt="CREAA staff group"
              className="whycreaa-img whycreaa-img--top"
            />
            <img
              src={IMG_KIDS}
              alt="Children at CREAA"
              className="whycreaa-img whycreaa-img--bottom"
            />
          </motion.div>

          <motion.div
            className="whycreaa-col whycreaa-col--content"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInRight}
          >
            <p className="whycreaa-intro">
              At CREAA, we pride ourselves on our meticulously designed
              contemporary amenities, innovative pedagogical approaches, and a
              devoted faculty committed to delivering pertinent and top-notch
              education. Our foremost objective is to guarantee that every
              student undergoes exceptional nurturing, equipping them to tackle
              life's myriad challenges with confidence and competence.
            </p>

            <h2 className="whycreaa-heading">CREAA’s unique offerings:</h2>

            <ul className="whycreaa-list">
              {offerings.map((item, idx) => (
                <li className="whycreaa-list-item" key={idx}>
                  <span className="whycreaa-list-icon" aria-hidden="true">
                    <FaHandPointRight />
                  </span>
                  <span className="whycreaa-list-text">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* BOTTOM SECTION */}
      <section className="whycreaa-highlights">
        <div className="whycreaa-highlights-container">
          {highlightCards.map((card, index) => {
            let variantsForCard = fadeInUp;
            if (card.variant === "left") variantsForCard = fadeInLeft;
            else if (card.variant === "right") variantsForCard = fadeInRight;

            const fadeInDown = {
              offscreen: { opacity: 0, y: -40 },
              onscreen: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.2, 0.9, 0.2, 1],
                },
              },
            };
            if (card.variant === "down") variantsForCard = fadeInDown;

            return (
              <motion.div
                key={card.title}
                className={`highlight-card ${card.colorClass}`}
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true, amount: 0.2 }}
                custom={index}
                variants={variantsForCard}
              >
                <div className="highlight-icon">{card.icon}</div>
                <h3 className="highlight-title">{card.title}</h3>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
