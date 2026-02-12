import React from "react";
import "./MultiImageBanner.css";
import MAIN_IMG2 from "../assets/gallery2.jpg"; 
/* IMPORT images from src/assets so webpack bundles them */
import MAIN_IMG from "../assets/gallery1.jpg";
import DECOR_1 from "../assets/aset-2.png";
import DECOR_2 from "../assets/aset-3-1.png";

export default function MultiImageBanner() {
  return (
    <>
    <section className="multi-banner">
      <div className="container columns">
        {/* LEFT column: text + small decor */}
        <div className="col left animated fadeInLeft" style={{ animationDelay: "0.12s" }}>
          <h4 className="muted">ABOUT US</h4>

          <h2 className="title">
            Ensure the involvement of every family within your classroom.
          </h2>

          <p className="lead">
          In the realm of education, the role of families is integral to a student's holistic growth. As educators, our commitment extends beyond the classroom walls, aiming to ensure the involvement of every family within your classroom. This collaborative approach not only enhances student learning but also creates a supportive community that nurtures success, confidence, and lifelong skills.
          </p>

          <img
            className="decor-small"
            src={DECOR_1}
            alt="decorative"
            loading="lazy"
            width="220"
            height="200"
          />
        </div>

        {/* RIGHT column: animated decorative images + clipped main image */}
        <div className="col right animated fadeInRight" style={{ animationDelay: "0.36s" }}>
          {/* decorative top graphic - positioned over the clipped image */}
          <img
  className="decor decor-top"
  src={DECOR_2}
  alt="decor top"
  loading="lazy"
  aria-hidden="true"
/>


          {/* main image masked/clipped */}
          <div className="mask-wrap" aria-hidden>
          <svg width="0" height="0" style={{ position: "absolute" }}>
  <defs>
    <mask id="cloverMask" maskContentUnits="objectBoundingBox">
      {/* black = hidden, white = visible */}
      <rect x="0" y="0" width="1" height="1" fill="black" />

      {/* Increased radii (0.24) and slightly moved centers make circles overlap */}
      <circle cx="0.30" cy="0.28" r="0.24" fill="white" />
      <circle cx="0.70" cy="0.28" r="0.24" fill="white" />
      <circle cx="0.30" cy="0.72" r="0.24" fill="white" />
      <circle cx="0.70" cy="0.72" r="0.24" fill="white" />

      {/* small center circle to smooth the join (optional) */}
      <circle cx="0.50" cy="0.50" r="0.08" fill="white" />
    </mask>
  </defs>
</svg>
            <div
              className="clipped"
              style={{ backgroundImage: `url(${MAIN_IMG})` }}
              role="img"
              aria-label="Students in classroom"
            />
          </div>

          {/* optional bottom decorative image (overflowing) */}
          {/* <img
            className="decor decor-bottom"
            src={DECOR_1}
            alt=""
            loading="lazy"
            aria-hidden="true"
            width="360"
            height="240"
          /> */}
        </div>
      </div>
    </section>
    
    <section className="why-section">
      <div className="why-container">
        {/* LEFT: masked blob image */}
        <div className="why-col image-col animated fadeInLeft" style={{ animationDelay: "0.12s" }}>
          {/* SVG mask - path approximates the organic blob used on the page */}
          {/* connected blob mask (drop-in) */}
<svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
  <defs>
    {/* maskContentUnits="objectBoundingBox" keeps coordinates in 0..1 space */}
    <mask id="blobMask" maskContentUnits="objectBoundingBox">
      <rect x="0" y="0" width="1" height="1" fill="black" />

      {/* path sized in objectBoundingBox coords to create the organic blob */}
      <path
        d="
          M0.15,0.52
          C0.06,0.30 0.14,0.12 0.32,0.10
          C0.50,0.08 0.66,0.18 0.78,0.26
          C0.90,0.36 0.94,0.52 0.86,0.66
          C0.78,0.78 0.62,0.86 0.46,0.88
          C0.34,0.89 0.22,0.86 0.12,0.78
          C0.06,0.72 0.08,0.62 0.15,0.52
          Z
        "
        fill="white"
      />
    </mask>
  </defs>
</svg>


          <div
            className="blob-image"
            style={{
              backgroundImage: `url(${MAIN_IMG2})`,
            }}
            role="img"
            aria-label="Students reading in class"
          />
        </div>

        {/* RIGHT: text */}
        <div className="why-col text-col animated fadeInRight" style={{ animationDelay: "0.28s" }}>
          <div className="kicker">WHY CHOOSE US</div>
          <h2 className="why-title">Transforming Lives, Daily</h2>
          <p className="why-lead">
            At Creaa Academy, we are more than just an educational institution. We are a community
            dedicated to the holistic transformation of individuals. Our commitment to
            &quot;Transforming Lives, Daily&quot; goes beyond mere words — it’s a philosophy that
            drives every aspect of our educational journey. Join us in exploring how we live up to
            this promise each day.
          </p>
        </div>
      </div>
    </section>
    </>
  );
}
