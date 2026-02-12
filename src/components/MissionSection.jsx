// src/components/MissionSection.jsx
import React from "react";
import "./MissionSection.css";
import { FaHandPointRight } from "react-icons/fa"; // recommended
import DECOR_1 from "../assets/15.jpeg";
import DECOR_2 from "../assets/16.jpeg";
import VISION_1 from "../assets/17.jpeg"; // not used here but kept if needed
import VISION_2 from "../assets/18.jpeg";

export default function MissionSection() {
  const items = [
    "Promoting excellence and equality in the educational development of all children.",
    "Developing expressive, creative and artistic abilities to the individual’s full capacity.",
    "Exploring into areas that are both interesting and rewarding by extending the educational program beyond classrooms.",
    "Fostering a child’s global awareness and a sense of responsibility for the long term care of the environment.",
    "Developing opportunities for formal and informal exchange of ideas with parents and the wider community.",
    "Instilling in our children a sense of respect towards authority and ensuring that school rules and norms are carefully observed.",
  ];

  return (
    <>
      <section className="mission-section" aria-labelledby="mission-title">
        <div className="mission-container">

          {/* Column 1 */}
          <div className="mission-col mission-col--image">
            <img
              src={DECOR_1}
              alt="Mission Image 1"
              className="mission-img"
              width="290"
              height="370"
            />
          </div>

          {/* Column 2 */}
          <div className="mission-col mission-col--image">
            <img
              src={DECOR_2}
              alt="Mission Image 2"
              className="mission-img"
              width="290"
              height="370"
            />
          </div>

          {/* Column 3 */}
          <div className="mission-col mission-col--content">
            <h2 id="mission-title" className="mission-title">Our Mission</h2>

            <ul className="mission-list" role="list">
              {items.map((text, idx) => (
                <li className="mission-item" key={idx}>
                  <span className="mission-icon" aria-hidden="true">
                    <FaHandPointRight />
                  </span>
                  <span className="mission-text">{text}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* Vision section (unchanged) */}
      <section className="vision-section" aria-labelledby="vision-title">
        <div className="vision-container">

          <div className="vision-left">
            <h2 id="vision-title" className="vision-title">Our Vision</h2>

            <div className="vision-item">
              <span className="vision-icon">
                <FaHandPointRight />
              </span>

              <p className="vision-text">
                Provide education, in a holistic manner, to enable the children to
                become critical thinkers, problem solvers, life-long learners and
                to be assets of the society they choose to live in.
              </p>
            </div>
          </div>

          <div className="vision-right">
            <img src={VISION_1} alt="Vision Img 1" className="vision-img" />
            <img src={VISION_2} alt="Vision Img 2" className="vision-img" />
          </div>

        </div>
      </section>
    </>
  );
}
