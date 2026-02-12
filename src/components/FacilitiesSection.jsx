import React from "react";
import { motion } from "framer-motion";
import "./FacilitiesSection.css";
import IMG_1 from "../assets/ComputerLab.jpg";
import IMG_2 from "../assets/schoolVan.jpg";
import IMG_3 from "../assets/library1.jpg";
import IMG_4 from "../assets/Day-Care.jpg";

const leftTextVariant = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const rightImageVariant = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut", delay: 0.15 },
  },
};

const rightTextVariant = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const leftImageVariant = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut", delay: 0.15 },
  },
};

export default function FacilitiesSection() {
  return (
    <section className="facilities-wrapper">
      {/* ---------- ROW 1 ---------- */}
      <div className="facility-row">
        <motion.div
          className="facility-text-wrapper"
          variants={leftTextVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <h2 className="facility-heading">Science, Math &amp; Computer Lab</h2>
          <p className="facility-text">
            Montessori students are exposed to the study of the basics of
            Algebra, Geometry, Statistics and Logic. Arithmetic is the Science
            of computing. By using positive real numbers and sensorial
            experiences, the concepts are instilled into the minds of the
            children at an early age.
          </p>
          <p className="facility-text">
            Mathematics helps in creating a strong base for the cognitive
            development in children. It also prepares them to develop abstract
            thinking through the use of learning materials that help to
            establish these abstract concepts very clearly.
          </p>
        </motion.div>

        <motion.div
          className="facility-image-wrapper"
          variants={rightImageVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          whileHover={{ scale: 1.02 }}
        >
          <img
           src={IMG_1}
            alt="Science, Math & Computer Lab"
            className="facility-image"
          />
        </motion.div>
      </div>

      {/* ---------- ROW 2 ---------- */}
      <div className="facility-row facility-row--reverse">

      <motion.div
          className="facility-text-wrapper"
          variants={rightTextVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <h2 className="facility-heading">Transportation</h2>
          <p className="facility-text">
            The need for safe transit of each child to school and back home is
            of prime importance to us. The school buses are manned by trained
            drivers and personnel sensitized to the needs of small children.
          </p>
          <p className="facility-text">
            These buses are equipped with trained, certified and experienced
            drivers and women personnel. All the related issues with regard to
            the school transport facility are managed by an efficient transport
            head-in-charge.
          </p>
        </motion.div>
        <motion.div
          className="facility-image-wrapper"
          variants={leftImageVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          whileHover={{ scale: 1.02 }}
        >
          <img
            src={IMG_2}
            alt="Transportation"
            className="facility-image"
          />
        </motion.div>

        
      </div>

      <div className="facility-row">
        <motion.div
          className="facility-text-wrapper"
          variants={leftTextVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <h2 className="facility-heading">Library</h2>
          <p className="facility-text">
          CREAA houses a huge, quiet, spacious, colourful and full-fledged library with a wide spectrum of books, catering to different genres. The library has earmarked areas for both junior readers and senior readers. The colourful, fairy-tale theme based library with books on fiction, non-fiction, documentaries, biographies, periodicals, encyclopaedias, Literature, Science, Humanities & Social Sciences, Technology, Psychology, Arts & Recreation, Essays & Speeches, etc. facilitates children for a quiet reading session at their own pace and it has been observed that this place is the most loved and frequently visited area by the children.
          </p>
        </motion.div>

        <motion.div
          className="facility-image-wrapper"
          variants={rightImageVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          whileHover={{ scale: 1.02 }}
        >
          <img
           src={IMG_3}
            alt="Science, Math & Computer Lab"
            className="facility-image"
          />
        </motion.div>
      </div>

      <div className="facility-row facility-row--reverse">

<motion.div
    className="facility-text-wrapper"
    variants={rightTextVariant}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.4 }}
  >
    <h2 className="facility-heading">Day Care</h2>
    <p className="facility-text">
    Creaa has meticulously designed learning spaces and a passionate set of teachers and caregivers who provide a safe, welcoming and stimulating environment for children.
    </p>
  </motion.div>
  <motion.div
    className="facility-image-wrapper"
    variants={leftImageVariant}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.4 }}
    whileHover={{ scale: 1.02 }}
  >
    <img
      src={IMG_4}
      alt="Transportation"
      className="facility-image"
    />
  </motion.div>

  
</div>
    </section>
  );
}
