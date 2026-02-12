import PexelsImage from '../assets/homepicture/pexels-ron-lach-10646410-980x653.jpg';
import './ThirdRowSection.css';

const ThirdRowSection = () => {
  return (
    <section className="third-row-section">
      <div className="third-row-container">
        <div className="third-row-column third-row-column-1">
          <div className="third-row-widget-wrap">
            <div className="third-row-heading">
              <h2 className="third-row-title">Individualized Consideration</h2>
            </div>
            <div className="third-row-heading">
              <h2 className="third-row-title third-row-subtitle">
                Individualized Consideration is a leadership approach that involves understanding, valuing, and addressing the unique needs and strengths of each individual within a group or organization.
              </h2>
            </div>
          </div>
        </div>

        <div className="third-row-column third-row-column-2">
          <div className="third-row-widget-wrap">
            <div className="third-row-image third-row-widget-container">
              <div className="image-circle-wrapper-green">
                <img 
                  src={PexelsImage} 
                  alt="Students Learning" 
                  className="third-row-img"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="third-row-column third-row-column-3">
          <div className="third-row-widget-wrap">
            <div className="third-row-heading">
              <h2 className="third-row-title">Value & Theme Based Education</h2>
            </div>
            <div className="third-row-heading">
              <h2 className="third-row-title third-row-subtitle">
                Value & Theme Based Education is an approach that integrates core values and overarching themes into the educational curriculum to instill moral, ethical, and social principles in students.
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThirdRowSection;
