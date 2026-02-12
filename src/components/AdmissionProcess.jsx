import React from "react";
import { FaHandPointRight } from "react-icons/fa";
import "./AdmissionProcess.css";

const points = [
  "Admission to the school is restricted by certain policies of the management and by the conditions of age, ability and conduct.",
  "The age of admission to grade 1 is 5 years 10 months on or before 1st June of the year of admission.",
  "At the time of admission, the students should be personally introduced to the Principal by his or her parents or guardian who will be responsible for his or her studies, conduct, regularity and discipline.",
  "During the admission, parents and guardians are requested to submit the following:",
  "An attested photocopy of the original birth certificate along with the admission form.",
  "Six passport size photos of the child.",
  "Two photographs of each parent or guardian.",
  "Medical report of the child from a practicing Paediatrician.",
  "After admission, if the document furnished at the time of admission is found to be false, the admission will be cancelled.",
  "One may consider oneself admitted only after paying all the fees required at the time of admission. Subsequently, withdrawals or no-attendance for long duration will mean the cancellation of the admission and no refund will be considered.",
];

export default function AdmissionProcess() {
  return (
    <section className="admission-section">
      <div className="admission-card">
        <ul className="admission-list">
          {points.map((text, index) => (
            <li key={index} className="admission-item">
              <span className="admission-icon">
                <FaHandPointRight aria-hidden="true" />
              </span>
              <span className="admission-text">{text}</span>
            </li>
          ))}
        </ul>

        {/* Decorative image at bottom-right */}
        {/* <img
          src="https://creaaacademy.org/wp-content/uploads/2023/08/aset-6.png"
          alt="School decorative illustration"
          className="admission-decor"
        /> */}
      </div>
    </section>
  );
}
