import React from "react";
import { motion } from "framer-motion";
import { FaRegEnvelopeOpen } from "react-icons/fa";
import "./ManagementSpeak.css";

import IMG_VASANTHA from "../assets/vasantha.jpg";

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

export default function ManagementSpeak() {
  return (
    <>
    <section className="management-section" aria-label="Management Speak">
      <div className="management-inner container">
        {/* Left column (text) */}
        <motion.div
          className="management-col management-col--text"
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.18 }}
          variants={leftVariant}
        >
          <div className="management-content">
            <h2 className="ms-name">Dr. Vasantha Kumar S.</h2>

            <h3 className="ms-degree">MBBS &amp; MD in Obstetrics &amp; Gynaecology</h3>

            <h4 className="ms-roles">Former Vice Principal at KIMS and Former Registrar at RGUHS</h4>

            <ul className="ms-contact">
              <li>
                <span className="ms-contact-icon" aria-hidden="true">
                  <FaRegEnvelopeOpen />
                </span>
                <a href="mailto:drvasanthkumar17@gmail.com" className="ms-contact-link">  
                    drvasanthkumar17@gmail.com
                </a>
              </li>
            </ul>

            <div className="ms-bio">
              <p>
              Our Chairman, Dr. Vasantha Kumar, fondly called Vasanth Uncle by the students, is a Futurist. Always inclined towards bettering the education eco- system, Vasanth Uncle being a successful and well known Gynaecologist and Former Vice Principal at KIMS, Bangalore and Former Registrar at RGUHS. He shouldered and encouraged Usha Aunty to establish Chiguru house of Montessori in 2004. Since then there has been no looking back and their passion for education has scripted and nurtured many young minds. Being a futurist, Vasanth uncle strongly believes in change and “Future is change”. Education builds the foundation for successful human capital. With his robust and enriching experience of more than three decades in teaching, administration, team building and people management, he believes in motivating his team of faculties to the fullest potential and leading CAFL towards excellence in every sphere. Children are the future of the country. Educating them is the need of the hour and the way ahead lies in their hands. Being a futurist, Vasanth Uncle strongly believes that Transformation of education as per the needs of children will lead them to pursue their passion. </p>
            </div>
          </div>
        </motion.div>

        {/* Right column (image) */}
        <motion.div
          className="management-col management-col--image"
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.18 }}
          variants={rightVariant}
        >
          <div className="management-image">
            <img src={IMG_VASANTHA} alt="Dr Vasantha Kumar" />
          </div>
        </motion.div>
      </div>
    </section>
    
    </>
  );
}
