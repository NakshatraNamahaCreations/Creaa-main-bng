import React from "react";
import ElementaryClassroom from "../assets/homepicture/Elementary_classroom_in_Alaska.jpg";
import Aset3 from "../assets/homepicture/aset-3.png";
import "./AboutSection.css";

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        {/* LEFT TEXT */}
        <div className="about-column about-column-1">
          <div className="about-widget-wrap">
            <div className="about-heading">
              <h2 className="about-title">Building Futures, One Lesson at a Time</h2>
            </div>

            <div className="about-heading">
              <p className="about-subtitle">
                At Creaa Academy, we believe that education should be more than just a series
                of lessons and assignments. We are dedicated to transforming the traditional
                classroom experience into an engaging and enjoyable journey that ignites a
                lifelong passion for learning.
              </p>
            </div>
          </div>
        </div>

        {/* CIRCLE IMAGE */}
        <div className="about-column about-column-2">
          <div className="about-widget-wrap">
            <div className="about-image about-widget-container">
              <div className="image-circle-wrapper">
                <img
                  src={ElementaryClassroom}
                  alt="Elementary Classroom"
                  className="about-img"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT ILLUSTRATION */}
        <div className="about-column about-column-3">
          <div className="about-widget-wrap">
            <div className="about-image about-widget-container">
              <img
                src={Aset3}
                alt="Educational Illustration"
                className="about-illustration-img"
                decoding="async"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
