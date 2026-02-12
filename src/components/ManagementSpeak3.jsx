import React from "react";
import { motion } from "framer-motion";
import { FaRegEnvelopeOpen,FaHandPointRight } from "react-icons/fa";

import "./ManagementSpeak.css";

import IMG_VASANTHA from "../assets/sigri.jpeg";

const leftVariant = {
  offscreen: { opacity: 0, x: -48, y: 8, scale: 0.995 },
  onscreen: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: { duration: 0.72, ease: [0.2, 0.9, 0.2, 1] },
  },
};

const rightVariant = {
  offscreen: { opacity: 0, x: 48, y: 8, scale: 0.995 },
  onscreen: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: { duration: 0.72, ease: [0.2, 0.9, 0.2, 1] },
  },
};

export default function ManagementSpeak3() {

  const items = [
    "PhD Scholar in the area of Higher Education at Indian Institute of Science.",
    "Masters in Mechanical Engineering at Wayne State University, Detroit, USA.",
    "Cofounder of CREAA Academy for Learning - A New Concept School.",
    "Founder of ‘FRIYAY’ Learning Academy.", 
    "Visiting Faculty at Indian Institute of Science.",
    "Member of People’s Education Society - PES Trust, Mandya.",
    "Actor in Theatre, Advertisement, Kannada Film Industry & Short Films.",
    "International Research Papers in Elsevier & Springer Publications.",
    "Invited Speaker in the area of Learning Strategy & Development at TEDx RVCE.",
    "Delivered Talks at Universities in Germany & Japan and the United Nations Youth Assembly.",
  ];


  return (
    <>
      <section className="management-section" aria-label="Management Speak">
        <div className="management-inner container">

          {/* LEFT SIDE COLUMN */}
          <motion.div
            className="management-col management-col--text"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.18 }}
            variants={leftVariant}
          >
            <div className="management-content">

              {/* NAME */}
              <h2 className="ms-name" style={{ color: "#f28c28" }}>
                Pundit Singri (Arjun V. Singar)
              </h2>

              <h3 className="ms-degree">
                PhD – Indian Institute of Science  
                <br />
                Educational Reformer & Strategist
              </h3>

              <h4 className="ms-roles">
                Founder & Educator – Friyay Learning Academy
                <br />
                Co-Founder & Executive Director – CREAA Academy for Learning (CBSE)
              </h4>

              {/* CONTACT */}
              <ul className="ms-contact">
                <li>
                  <span className="ms-contact-icon">
                    <FaRegEnvelopeOpen />
                  </span>
                  <a href="mailto:punditsingri@gmail.com" className="ms-contact-link">
                  punditsingri@gmail.com
                  </a>
                </li>

                <li>
                  <span className="ms-contact-icon">
                    <FaRegEnvelopeOpen />
                  </span>
                  <a href="mailto:arjunsingargowda@gmail.com" className="ms-contact-link">
                  arjunsingargowda@gmail.com
                  </a>
                </li>
              </ul>

              {/* ABOUT POINTS */}
              <div className="ms-bio">
              <ul className="mission-list" role="list">
              {items.map((text, idx) => (
                <li className="mission-item" key={idx}>
                  <span className="mission-icon" aria-hidden="true">
                    <FaHandPointRight />
                  </span>
                  <span className="mission-text">{text}</span>
                </li>
              ))}
            </ul>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE IMAGE */}
          <motion.div
            className="management-col management-col--image"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.18 }}
            variants={rightVariant}
          >
            <div className="management-image" >
              <img src={IMG_VASANTHA} alt="Pundit Singri" />
            </div>
          </motion.div>

        </div>
      </section>
    </>
  );
}
