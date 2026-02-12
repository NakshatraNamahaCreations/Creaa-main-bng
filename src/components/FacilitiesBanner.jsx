// src/components/PhilosophyBanner.jsx
import React from "react";
import bg from "../assets/philosophy.jpg"; // <-- adjust path to where you put the file
import "./PhilosophyBanner.css";

export default function FacilitiesBanner() {
  return (
    <>
    <section
      className="philosophy-hero"
      style={{ backgroundImage: `url(${bg})` }} // inline background from imported file
      aria-label="Philosophy hero"
    >
      <div className="overlay" />
      <h2 className="hero-title">      Facilities</h2>
    </section>

    
    </>
  );
}
