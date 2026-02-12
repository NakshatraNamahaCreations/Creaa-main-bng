import React from "react";
import "./MultiImageBanner.css";
import { motion } from "framer-motion";
import MAIN_IMG2 from "../assets/14.jpg"; 
/* IMPORT images from src/assets so webpack bundles them */
import MAIN_IMG from "../assets/child1.jpg";
import DECOR_1 from "../assets/aset-2.png";
import DECOR_2 from "../assets/aset-3-1.png";



const fadeInLeft = {
    offscreen: { opacity: 0, x: -50 },
    onscreen: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.2, 0.9, 0.2, 1] },
    },
  };
  
  const fadeInUp = {
    offscreen: { opacity: 0, y: 40 },
    onscreen: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.2, 0.9, 0.2, 1] },
    },
  };
  
  const fadeInRight = {
    offscreen: { opacity: 0, x: 50 },
    onscreen: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.2, 0.9, 0.2, 1] },
    },
  };
export default function MultiImageBanner1() {
  return (
    <>
    <section className="multi-banner">
      <div className="container columns">
        {/* LEFT column: text + small decor */}
        <div className="col left animated fadeInLeft" style={{ animationDelay: "0.12s" }}>
      

          <h2 className="title">
          CENTRAL BOARD OF SECONDARY EDUCATION (CBSE) CURRICULUM
          </h2>

          <p className="lead">
          CREAA is affiliated to the CBSE board and follows English as the medium of instruction. It has a pattern to include the subjects in its curriculum, English as the First language and Kannada/Hindi as a Second language from Grade 1.
          </p>

          <img
            className="decor-small"
            src={DECOR_1}
            alt="decorative"
            loading="lazy"
            width="220"
            height="200"
          />
        </div>

        {/* RIGHT column: animated decorative images + clipped main image */}
        <div className="col right animated fadeInRight" style={{ animationDelay: "0.36s" }}>
          {/* decorative top graphic - positioned over the clipped image */}
          <img
  className="decor decor-top"
  src={DECOR_2}
  alt="decor top"
  loading="lazy"
  aria-hidden="true"
/>


          {/* main image masked/clipped */}
          <div className="mask-wrap" aria-hidden>
          <svg width="0" height="0" style={{ position: "absolute" }}>
  <defs>
    <mask id="cloverMask" maskContentUnits="objectBoundingBox">
      {/* black = hidden, white = visible */}
      <rect x="0" y="0" width="1" height="1" fill="black" />

      {/* Increased radii (0.24) and slightly moved centers make circles overlap */}
      <circle cx="0.30" cy="0.28" r="0.24" fill="white" />
      <circle cx="0.70" cy="0.28" r="0.24" fill="white" />
      <circle cx="0.30" cy="0.72" r="0.24" fill="white" />
      <circle cx="0.70" cy="0.72" r="0.24" fill="white" />

      {/* small center circle to smooth the join (optional) */}
      <circle cx="0.50" cy="0.50" r="0.08" fill="white" />
    </mask>
  </defs>
</svg>
            <div
              className="clipped"
              style={{ backgroundImage: `url(${MAIN_IMG})` }}
              role="img"
              aria-label="Students in classroom"
            />
          </div>

          {/* optional bottom decorative image (overflowing) */}
          {/* <img
            className="decor decor-bottom"
            src={DECOR_1}
            alt=""
            loading="lazy"
            aria-hidden="true"
            width="360"
            height="240"
          /> */}
        </div>
      </div>
    </section>
    <section className="assess-section">
      <div className="assess-container">
        <div className="assess-grid">
          {/* Card 1 */}
          <motion.article
            className="assess-card"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInLeft}
          >
            <h3 className="assess-title">
              Elementary Montessori –<br />
              Level 1 (Grade 1 – 3) &amp; Level 2 (Grade 4 – 6):
            </h3>
            <p className="assess-text">
            Lower Primary classes have an ongoing assessment and evaluation as a part of everyday activity. Students are assessed through worksheets and day to day activities. Student portfolios are maintained which contain the work samples and worksheets of every day activity.
            </p>
          </motion.article>

          {/* Card 2 */}
          <motion.article
            className="assess-card"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInUp}
          >
            <h3 className="assess-title">Grade 7 – 10:</h3>
            <p className="assess-text">
            Evaluation is based on the student’s performance during the entire year and due weight age is given to all the tests/examinations, assignments and project work.
            </p>
          </motion.article>

          {/* Card 3 */}
          <motion.article
            className="assess-card"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInRight}
          >
            <h3 className="assess-title">Specialized Counsellor:</h3>
            <p className="assess-text">
            CREAA provides a specialized counselling support for its children as part of an academic activity. Specialized counsellors always have a positive impact on the students they work with. The specialized counsellor collects complete information of the child who is in need of help be it academic or emotional help. The counsellor, makes an observation of the child’s area of concern in order to understand the issue.
            </p>
          </motion.article>
        </div>
      </div>
    </section>
   
    </>
  );
}
