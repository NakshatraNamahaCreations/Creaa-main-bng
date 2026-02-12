import PexelsImage from '../assets/homepicture/pexels-ron-lach-10646410-980x653.jpg';
import WebpImage from '../assets/homepicture/86dddb84-9e09-11ec-9dea-cf986250bae9_1646658838720-768x432.webp';
import './SecondRowSection.css';

const SecondRowSection = () => {
  return (
    <section className="second-row-section">
      <div className="second-row-container">
        <div className="second-row-column second-row-column-1">
          <div className="second-row-widget-wrap">
            <div className="second-row-image second-row-widget-container">
              <div className="image-circle-wrapper-yellow">
                <img 
                  src={PexelsImage} 
                  alt="Students Learning" 
                  className="second-row-img"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="second-row-column second-row-column-2">
          <div className="second-row-widget-wrap">
            <div className="second-row-heading">
              <h2 className="second-row-title">Montessori and Friyay Approach</h2>
            </div>
            <div className="second-row-heading">
              <h2 className="second-row-title second-row-subtitle">
                Montessori and Friyay Approach combines the principles of Montessori education with a modern, innovative, and exciting Friday-based learning approach.
              </h2>
            </div>
          </div>
        </div>

        <div className="second-row-column second-row-column-3">
          <div className="second-row-widget-wrap">
            <div className="second-row-image second-row-widget-container">
              <div className="image-circle-wrapper-yellow">
                <img 
                  src={WebpImage} 
                  alt="Educational Environment" 
                  className="second-row-img"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecondRowSection;
