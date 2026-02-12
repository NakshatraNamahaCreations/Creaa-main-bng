// src/components/MathLanguageSection.jsx
import React from "react";
import { motion } from "framer-motion";
import "./MathLanguageSection.css";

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

export default function MathLanguageSection() {
  return (
    <>
      {/* MATHEMATICS – text left, green block + image right */}
      <section className="ml-section">
        <div className="ml-container">
          {/* Text column */}
          <motion.div
            className="ml-col ml-col--text"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInLeft}
          >
            <h2 className="ml-heading ml-heading--green">MATHEMATICS</h2>

            <p className="ml-body">
            The Elementary program at CREAA is for students between the age group of six to twelve years. This is the time when students need to be guided to channelize their curiosity to learn through exploration, orientation, imagination, repetition, precision and communication. The Elementary lessons and materials are multi-sensory, dramatic, and impressionistic in nature. They are meant to ignite the imagination and curiosity of young students. The Elementary Montessori Curriculum is dually thematic and integrated. This kind of curriculum helps to merge different subjects like Physics, Geography and History. This is a study of the physical universe along with Biology and Chemistry, which belong to the world of Nature and human experiences. With the Elementary Montessori Curriculum, each lesson in turn leads to multiple new lessons.
            </p>
          </motion.div>

          {/* Image column */}
          <motion.div
            className="ml-col ml-col--image"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInRight}
          >
            <div className="ml-image-frame ml-image-frame--green">
              <img
                src="/images/math.png"
                alt="Mathematics Montessori environment"
                className="ml-image"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* LANGUAGE – orange block + image left, text right */}
      <section className="ml-section">
        <div className="ml-container ml-container--reverse">
          {/* Image column */}
          <motion.div
            className="ml-col ml-col--image"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInLeft}
          >
            <div className="ml-image-frame ml-image-frame--orange">
              <img
               src="/images/language.png"
                alt="Language Montessori environment"
                className="ml-image"
              />
            </div>
          </motion.div>

          {/* Text column */}
          <motion.div
            className="ml-col ml-col--text"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInRight}
          >
            <h2 className="ml-heading ml-heading--orange">LANGUAGE</h2>

            <p className="ml-body">
            Montessori students are exposed to the study of the basics of Algebra, Geometry, Statistics and Logic. Arithmetic is the Science of computing. By using positive real numbers and sensorial experiences, the concepts are instilled into the minds of the children at an early age. Mathematics helps in creating a strong base for the cognitive development in children. It also prepares them to develop abstract thinking through the use of learning materials that help to establish these abstract concepts very clearly.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="ml-section">
        <div className="ml-container">
          {/* Text column */}
          <motion.div
            className="ml-col ml-col--text"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInLeft}
          >
            <h2 className="ml-heading ml-heading--yellow">SCIENCE, GEOGRAPHY AND HISTORY</h2>

            <p className="ml-body">
            The scope of the Montessori science curriculum includes an in-depth preview to subjects like Botany, Zoology, Chemistry, Physics, Geology and Astronomy. This approach triggers the fascination of the Universe in the young minds of children and helps them to develop and interest in the discovery of the world and nature. The Nature Table displays plants, animal and experiments. It helps children to understand the natural environment and introduces them to the concept of Science.
            </p>
          </motion.div>

          {/* Image column */}
          <motion.div
            className="ml-col ml-col--image"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInRight}
          >
           <div className="ml-image-frame ml-image-frame--yellow">
              <img
                src="/images/science1.png"
                alt="Mathematics Montessori environment"
                className="ml-image"
              />
            </div>
          </motion.div>
        </div>
      </section>
      <section className="ml-section">
        <div className="ml-container ml-container--reverse">
          {/* Image column */}
          <motion.div
            className="ml-col ml-col--image"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInLeft}
          >
            <div className="ml-image-frame ml-image-frame--green">
              <img
                 src="/images/art.png"
                alt="Language Montessori environment"
                className="ml-image"
              />
            </div>
          </motion.div>

          {/* Text column */}
          <motion.div
            className="ml-col ml-col--text"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInRight}
          >
            <h2 className="ml-heading ml-heading--green">ARTS</h2>

            <p className="ml-body">
            Children are introduced to various facets of art through materials, audio visuals, music and movement. Theatre and Library are also vital instruction medium to introduce children to arts.
            Note: Before admitting your child to the CREAA, we request parents to take a tour of our school and observe our children at work and the materials in their respective environments.
            </p>
          </motion.div>
        </div>
      </section>

    </>
  );
}
