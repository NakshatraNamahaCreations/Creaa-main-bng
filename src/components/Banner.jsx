import { useState, useEffect } from "react";
import banner1 from "../assets/homebanner/banner1.jpeg";
import banner2 from "../assets/homebanner/banner2.jpeg";
import banner3 from "../assets/homebanner/banner3.jpeg";
import banner4 from "../assets/homebanner/banner4.jpeg";
import "./Banner.css";

const Banner = () => {
  const images = [banner1, banner2, banner3, banner4];

  const bannerTexts = [
    "A New Concept CBSE School",
    "Creating Critical Thinkers and Problem Solvers",
    "A New Concept CBSE School",
    "A New Concept CBSE School",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="banner-container">
      <div className="banner-slider">
        {images.map((image, index) => (
          <div
            key={index}
            className={`banner-slide ${
              index === currentIndex ? "active" : ""
            }`}
            style={{ backgroundImage: `url(${image})` }}
          >
            <div className="banner-overlay"></div>

            <div
              className={`banner-text-container ${
                index === currentIndex ? "active" : ""
              }`}
            >
              <div
                className={`banner-text banner-text-main ${
                  index === 1 ? "banner-text-small" : ""
                }`}
              >
                {bannerTexts[index]}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Banner;
