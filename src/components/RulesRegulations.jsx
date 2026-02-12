import React from "react";
import { FaThumbsUp } from "react-icons/fa";
import "./RulesRegulations.css";

const rules = [
  "Students should be punctual for assembly.",
  "Students are expected to follow CREAA behavioural policy, obey the school authorities in all matters and are requested to follow the instructions given by the school authorities.",
  "Irregular attendance, habitual negligence in the school work shall not be entertained.",
  "Any reported or observed objectionable conduct of the pupil inside the campus will invite disciplinary consequence."
];

export default function RulesRegulations() {
  return (
    <section className="rules-section">
      <div className="rules-inner">
        <h2 className="rules-title">Rules And Regulations</h2>

        <ul className="rules-list">
          {rules.map((rule, index) => (
            <li key={index} className="rules-item">
              <span className="rules-icon">
                <FaThumbsUp aria-hidden="true" />
              </span>
              <span className="rules-text">{rule}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
