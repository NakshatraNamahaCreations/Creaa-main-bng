import { Link } from 'react-router-dom';
import BookIcon from '../assets/homepicture/aset-2.png';
import AboutBannerImage from '../assets/homebanner/about_banner.jpg';
import Aset3Image from '../assets/homepicture/aset-3.png';
import './FamilyInvolvementSection.css';

const FamilyInvolvementSection = () => {
  return (
    <section className="family-involvement-section">
      <div className="family-involvement-container">
        <div className="family-involvement-left">
          <div className="elementor-widget-wrap elementor-element-populated">
            <div className="elementor-element elementor-element-ddaa06a elementor-widget elementor-widget-heading">
              <div className="elementor-widget-container">
                <h2 className="elementor-heading-title elementor-size-default about-us-label">ABOUT US</h2>
              </div>
            </div>

            <div className="elementor-element elementor-element-385bae1 elementor-widget elementor-widget-heading">
              <div className="elementor-widget-container">
                <h2 className="elementor-heading-title elementor-size-default family-involvement-title"style={{fontWeight:"600"}}>
                  Ensure the involvement of every family within your classroom.
                </h2>
              </div>
            </div>

            <div className="elementor-element elementor-element-184131d elementor-widget elementor-widget-heading">
              <div className="elementor-widget-container">
                <h2 className="elementor-heading-title elementor-size-default family-involvement-description" style={{lineHeight:"1.2rem"}}>
                  In the realm of education, the role of families is integral to a student's holistic growth. As educators, our commitment extends beyond the classroom walls, aiming to ensure the involvement of every family within your classroom. This collaborative approach not only enhances student learning but also creates a supportive community that nurtures success, confidence, and lifelong skills.
                </h2>
              </div>
            </div>

            <div className="elementor-element elementor-element-d09af68 elementor-widget elementor-widget-image">
              <div className="elementor-widget-container">
                <img 
                  loading="lazy" 
                  decoding="async" 
                  width="500" 
                  height="323" 
                  src={BookIcon} 
                  className="attachment-large size-large wp-image-461" 
                  alt="Book illustration"
                />
                
                {/* Green Read More Button */}
                <Link to="/about" className="read-more-button">
                  READ MORE
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="family-involvement-right">
          {/* Decorative aset-3 image in background */}
          <div className="aset3-decorative-bg">
            <img 
              src={Aset3Image} 
              alt="Educational illustration" 
              className="aset3-bg-image"
            />
          </div>
          
          {/* Main classroom image in custom shape */}
          <div className="classroom-image-container">
            <div className="custom-shape-mask">
              <img 
                src={AboutBannerImage} 
                alt="Students in classroom" 
                className="classroom-image"
              />
            </div>
            
            {/* Orange overlay section */}
            <div className="orange-overlay-section">
              <div className="orange-widget-wrap">
                <div className="orange-widget-container">
                  <h2 className="orange-heading-title">
                    In a rapidly changing world, exceptional educators are adaptable. They incorporate technology, embrace diverse teaching methods, and adjust their strategies to cater to evolving student needs, ensuring relevance and effectiveness in their instruction.
                  </h2>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default FamilyInvolvementSection;
