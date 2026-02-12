import banner2 from '../assets/homebanner/banner2.jpeg';
import premontessori1 from '../assets/montessori/premontessori.jpg';
import premontessori2 from '../assets/montessori/premontessori2.png';
import './PrePrimaryMontessori.css';

const PrePrimaryMontessori = () => {
  return (
    <div className="pre-primary-montessori-page">
      {/* Banner Section */}
      <div className="pre-primary-banner-section">
        <div 
          className="pre-primary-banner-image"
          style={{ backgroundImage: `url(${banner2})` }}
        >
          <div className="pre-primary-banner-overlay"></div>
          <div className="pre-primary-heading-wrapper">
            <h2 className="elementor-heading-title pre-primary-title">
              Pre-Primary Montessori
            </h2>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="elementor-section elementor-section-boxed">
        <div className="elementor-container elementor-column-gap-default">
          {/* Left Column - Image */}
          <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-a96cbac animated fadeInLeft">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-f05d8b6 elementor-widget elementor-widget-image">
                <div className="elementor-widget-container">
                  <img 
                    fetchPriority="high"
                    decoding="async"
                    width="350"
                    height="200"
                    src={premontessori1}
                    className="attachment-large size-large wp-image-1414"
                    alt="Pre-Primary Montessori"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Text Content */}
          <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-9b6100f animated fadeInRight">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-65ff20a elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title elementor-size-default">
                    Pre-Primary Montessary Caters the age group from 1½ Years to 5½ Years. Children are received at 9:30 am, with the traditional Indian 'Namaste'. Once the children walk into the environment, they are greeted by their adult and then go about taking their mats, unrolling it and choosing the material they want to work with, be it Exercises of Practical Life, Sensorial, Language or Arithmetic. The adults are there to help and guide the children only when necessary. Work starts from the minute the children walk into the environment and they know that if they feel hungry at any point of time, they have all the freedom to take their snack bag and have their yummy and healthy food at the snack corner.
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Second Content Section - Reversed Layout */}
      <div className="elementor-section elementor-section-boxed">
        <div className="elementor-container elementor-column-gap-default">
          {/* Left Column - Text Content */}
          <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-9b6100f animated fadeInLeft">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-65ff20a elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title elementor-size-default">
                    Once they finish they can either go back to working with the material or join in the group presentations be it Language, Geography or Biology. Around 12:00 am the children generally break for 'Blue Line' activities. Culture is a strong binding force in societies and every child is rooted in a culture that influence their life style and attitude towards life. All major festivals are celebrated at CREAA which aim towards developing tolerance, understanding and respect for a harmonious social living.
                  </h2>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-a96cbac animated fadeInRight">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-f05d8b6 elementor-widget elementor-widget-image">
                <div className="elementor-widget-container">
                  <img 
                    fetchPriority="high"
                    decoding="async"
                    width="350"
                    height="200"
                    src={premontessori2}
                    className="attachment-large size-large wp-image-1414"
                    alt="Pre-Primary Montessori Activities"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Four Primary Environments Section */}
      <div className="elementor-section elementor-section-boxed environments-section">
        <div className="elementor-container elementor-column-gap-default">
          <div className="elementor-column elementor-col-100 elementor-top-column">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-c20c52e elementor-align-left elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list">
                <div className="elementor-widget-container">
                  <div className="elementor-element elementor-widget elementor-widget-heading">
                    <div className="elementor-widget-container">
                      <h2 className="environments-title">
                        The four primary environments in a Montessori classroom are:
                      </h2>
                    </div>
                  </div>
                  
                  <ul className="elementor-icon-list-items environments-list">
                    <li className="elementor-icon-list-item environment-item">
                      <span className="elementor-icon-list-icon">
                        <i aria-hidden="true" className="icon icon-open-book"></i>
                      </span>
                      <span className="elementor-icon-list-text environment-text">Mathematics</span>
                    </li>
                    <li className="elementor-icon-list-item environment-item">
                      <span className="elementor-icon-list-icon">
                        <i aria-hidden="true" className="icon icon-open-book"></i>
                      </span>
                      <span className="elementor-icon-list-text environment-text">Language</span>
                    </li>
                    <li className="elementor-icon-list-item environment-item">
                      <span className="elementor-icon-list-icon">
                        <i aria-hidden="true" className="icon icon-open-book"></i>
                      </span>
                      <span className="elementor-icon-list-text environment-text">Science, Geography and History</span>
                    </li>
                    <li className="elementor-icon-list-item environment-item">
                      <span className="elementor-icon-list-icon">
                        <i aria-hidden="true" className="icon icon-open-book"></i>
                      </span>
                      <span className="elementor-icon-list-text environment-text">Arts</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrePrimaryMontessori;
