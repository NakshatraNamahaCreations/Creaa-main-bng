// ActivitiesSection.jsx
import React from "react";
import { motion } from "framer-motion";
import "./ActivitiesSection.css";

// ⭐ ICONS (based on your headings)
import { FaPalette } from "react-icons/fa"; // Art & Craft
import { GiMagnifyingGlass } from "react-icons/gi"; // Science Safari
import { MdCelebration } from "react-icons/md"; // Cultural Day
import { RiBook2Fill } from "react-icons/ri"; // Publication Party
import { FaPiggyBank } from "react-icons/fa"; // Bank of Creaa
import { GiLaurels } from "react-icons/gi"; // Investiture Ceremony

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

// 🟦 Reusable Card Component
function ActivityCard({ side, Icon, title, text }) {
  const variant = side === "left" ? fadeLeft : fadeRight;

  return (
    <motion.div
      className="activity-item"
      variants={variant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -8 }}
    >
      {/* ICON CIRCLE */}
      <div className="icon-circle">
        <Icon className="activity-icon" />
      </div>

      <div className="activity-content-card">
        <h2 className="activity-title">{title}</h2>
        <p className="activity-text">{text}</p>
      </div>
    </motion.div>
  );
}

export default function ActivitiesSection() {
  return (
    <section className="activities-wrapper">
      <div className="activities-inner">
        {/* ROW 1 */}
        <ActivityCard
          side="left"
          Icon={FaPalette}
          title="SUPW / ART AND CRAFT"
          text="Art and Craft inspire creativity and imagination. Students develop fine motor skills, self-expression, and artistic thinking through hands-on activities."
        />

        <ActivityCard
          side="right"
          Icon={GiMagnifyingGlass}
          title="SCIENCE SAFARI"
          text="A fun-filled learning experience where students visit science parks, historical places, temples, and nature spots to explore and observe the world."
        />

        {/* ROW 2 */}
        <ActivityCard
          side="left"
          Icon={MdCelebration}
          title="CULTURAL DAY / LITERARY DAY"
          text="An annual festival where students showcase their talents in dance, drama, storytelling, and creative writing. A celebration of language and culture."
        />

        <ActivityCard
          side="right"
          Icon={RiBook2Fill}
          title="PUBLICATION PARTY"
          text="Students publish their creative thoughts as books, embracing imagination and expression while developing early writing and communication skills."
        />

        {/* ROW 3 */}
        <ActivityCard
          side="left"
          Icon={FaPiggyBank}
          title="BANK OF CREAA"
          text="A school banking system teaching financial discipline, savings habits, and money management by depositing a monthly amount."
        />

        <ActivityCard
          side="right"
          Icon={GiLaurels}
          title="INVESTITURE CEREMONY"
          text="A leadership ceremony where elected student leaders pledge to take responsibility. Encourages confidence, discipline, and organizational skills."
        />
      </div>
    </section>
  );
}
