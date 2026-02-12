import React from "react";
import { motion } from "framer-motion";
import { FaRegEnvelopeOpen, FaPhoneAlt } from "react-icons/fa";
import IMG_USHA from "../assets/usha.jpg";
import "./Management2.css";

const fadeLeft = {
  offscreen: { opacity: 0, x: -48, y: 8, scale: 0.98 },
  onscreen: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: { duration: 0.72, ease: [0.2, 0.9, 0.2, 1] },
  },
};

const fadeRight = {
  offscreen: { opacity: 0, x: 48, y: 8, scale: 0.98 },
  onscreen: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: { duration: 0.72, ease: [0.2, 0.9, 0.2, 1] },
  },
};

export default function ManagementSpeak2() {
  return (
    <section className="usha-section">
      <div className="usha-wrapper container">

        {/* IMAGE COLUMN */}
        <motion.div
          className="usha-col usha-img-col"
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeLeft}
        >
          <div className="usha-img-box">
            <img src={IMG_USHA} alt="Dr. Usha Vasanth" />
          </div>
        </motion.div>

        {/* TEXT COLUMN */}
        <motion.div
          className="usha-col usha-text-col"
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeRight}
        >
          <div className="usha-content">

            <h2 className="usha-name">Dr. Usha Vasanth</h2>
            <h3 className="usha-degree">MBBS; MD (Pathology)</h3>
            <h4 className="usha-role">Former Professor of Pathology at KIMS, Bengaluru.</h4>

            <div className="usha-contacts">
              <div className="usha-contact-item">
                <FaPhoneAlt className="usha-contact-icon" />
                <span className="usha-contact-text">+91 - 9341228943</span>
              </div>

              <div className="usha-contact-item">
                <FaRegEnvelopeOpen className="usha-contact-icon" />
                <a
                  className="usha-contact-link"
                  href="mailto:ushavasanth1959@gmail.com"
                >
                  ushavasanth1959@gmail.com
                </a>
              </div>
            </div>

            <p className="usha-bio">
            Our Director Dr Usha Vasanth, fondly called Usha Aunty by the students, is a visionary. She strives for perfection in all she does. An idealist, she provides an excellent atmosphere and conducive ambience for healthy and happy learning. She embodies the attributes of a sagacious mentor and a caring perfectionist who has dedicated her life to the well-being of this institution. Her contribution to this institution from its inception is woven into the lives of students and teachers who serve here. Usha Aunty is a “Doctor” by profession and a educationist by passion. Usha aunty started her career in 1984 as Pathologist in KIMS, Bangalore. She closely worked at Maruthi College of Dental Sciences, Bangalore as Professor and Head, Department of Pathology. It was in 2000, her passion for education thrusted her to do a course in Montessori. Post gaining knowledge on Montessori system of education, there was no stopping and looking back. Usha aunty started Chiguru House of Montessori in 2004. Since 2004 Chiguru Montessori house of children has taught over 1000 children. The holistic development offered at Chiguru made parents crave for more. Parents continuous insistence and Usha aunty’s passion towards education, paved way to establishing CREAA ACADEMY OF LEARNING in 2009. Being a Montessorian at heart and a strong proponent of enquiry based learning, Usha aunty strongly believes in student centric ‘Hands on Learning’ – “Hand and Mind in harmony”.
            </p>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
