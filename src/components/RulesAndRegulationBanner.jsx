// src/components/PhilosophyBanner.jsx
import React from "react";
import bg from "../assets/philosophy.jpg"; // <-- adjust path to where you put the file
import "./PhilosophyBanner.css";

export default function RulesAndRegulationBanner() {
  return (
    <>
    <section
      className="philosophy-hero"
      style={{ backgroundImage: `url(${bg})` }} // inline background from imported file
      aria-label="Philosophy hero"
    >
      <div className="overlay" />
      <h2 className="hero-title">Rules And Regulations</h2>
    </section>

    
    </>
  );
}
