// src/components/PrePrimarySection.jsx
import React from "react";
import { motion } from "framer-motion";
import "./PrePrimarySection.css";
import preprimaryImg from "../assets/preprimary.jpg"; 
import primaryactivities from '../assets/12.jpg'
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

export default function PrePrimarySection() {
  return (
    <>
      {/* SECTION 1 – IMAGE LEFT, TEXT RIGHT */}
      <section className="preprimary-section">
        <div className="preprimary-container">
          {/* Image left */}
          <motion.div
            className="preprimary-col preprimary-col--image"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInLeft}
          >
           <img
  src={preprimaryImg}
  alt="Pre-Primary Montessori group"
  className="preprimary-img"
/>

          </motion.div>

          {/* Text right */}
          <motion.div
            className="preprimary-col preprimary-col--text"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInRight}
          >
        
            <p className="preprimary-text">
              
Pre-Primary Montessary Caters the age group from 11/2Years to 51/2Years. Children are received at 9:30 am, with the traditional Indian 'Namaste'. Once the children walk into the environment, they are greeted by their adult and then go about taking their mats, unrolling it and choosing the material they want to work with, be it Exercises of Practical Life, Sensorial, Language or Arithmetic. The adults are there to help and guide the children only when necessary. Work starts from the minute the children walk into the environment and they know that if they feel hungry at any point of time, they have all the freedom to take their snack bag and have their yummy and healthy food at the snack corner.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 – TEXT LEFT, IMAGE RIGHT */}
      <section className="preprimary-section">
        <div className="preprimary-container preprimary-container--reverse">
          {/* Text left */}
          <motion.div
            className="preprimary-col preprimary-col--text"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInLeft}
          >
            <p className="preprimary-text">
            Once they finish they can either go back to working with the material or join in the group presentations be it Language, Geography or Biology. Around 12:00 am the children generally break for ‘Blue Line’ activities. Culture is a strong binding force in societies and every child is rooted in a culture that influence their life style and attitude towards life. All major festivals are celebrated at CREAA which aim towards developing tolerance, understanding and respect for a harmonious social living.
            </p>
          </motion.div>

          {/* Image right */}
          <motion.div
            className="preprimary-col preprimary-col--image"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInRight}
          >
                    <img
  src={primaryactivities}
  alt="Pre-Primary Montessori activities"
  className="preprimary-img"
/>
           
          </motion.div>
        </div>
      </section>
    </>
  );
}
