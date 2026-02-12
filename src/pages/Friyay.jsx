import banner2 from '../assets/homebanner/banner2.jpeg';
import './Friyay.css';

const Friyay = () => {
  return (
    <div className="friyay-page">
      {/* Banner Section */}
      <div className="friyay-banner-section">
        <div 
          className="friyay-banner-image"
          style={{ backgroundImage: `url(${banner2})` }}
        >
          <div className="friyay-banner-overlay"></div>
          <div className="friyay-heading-wrapper">
            <h2 className="elementor-heading-title friyay-title">
              FRIYAY
            </h2>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="friyay-content-section">
        <div className="elementor-container elementor-column-gap-default">
          <div className="elementor-row">
            {/* Left Column - Text Content */}
            <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-friyay-left">
              <div className="elementor-widget-wrap elementor-element-populated">
                <div className="elementor-element elementor-element-49891ce elementor-widget elementor-widget-heading" data-id="49891ce" data-element_type="widget" data-widget_type="heading.default">
                  <div className="elementor-widget-container">
                    <h2 className="elementor-heading-title elementor-size-default friyay-heading">FRIYAY ®</h2>
                  </div>
                </div>

                <div className="elementor-element elementor-element-c360f0a elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" data-id="c360f0a" data-element_type="widget" data-widget_type="icon-list.default">
                  <div className="elementor-widget-container">
                    <ul className="elementor-icon-list-items">
                      <li className="elementor-icon-list-item">
                        <span className="elementor-icon-list-icon">
                          <i aria-hidden="true" className="fas fa-check-circle"></i>
                        </span>
                        <span className="elementor-icon-list-text">Customised Learning</span>
                      </li>
                      <li className="elementor-icon-list-item">
                        <span className="elementor-icon-list-icon">
                          <i aria-hidden="true" className="fas fa-check-circle"></i>
                        </span>
                        <span className="elementor-icon-list-text">Personalised Education</span>
                      </li>
                      <li className="elementor-icon-list-item">
                        <span className="elementor-icon-list-icon">
                          <i aria-hidden="true" className="fas fa-check-circle"></i>
                        </span>
                        <span className="elementor-icon-list-text">Problem/Project Based Learning</span>
                      </li>
                      <li className="elementor-icon-list-item">
                        <span className="elementor-icon-list-icon">
                          <i aria-hidden="true" className="fas fa-check-circle"></i>
                        </span>
                        <span className="elementor-icon-list-text">Collaborative Learning</span>
                      </li>
                      <li className="elementor-icon-list-item">
                        <span className="elementor-icon-list-icon">
                          <i aria-hidden="true" className="fas fa-check-circle"></i>
                        </span>
                        <span className="elementor-icon-list-text">Experential Learning</span>
                      </li>
                      <li className="elementor-icon-list-item">
                        <span className="elementor-icon-list-icon">
                          <i aria-hidden="true" className="fas fa-check-circle"></i>
                        </span>
                        <span className="elementor-icon-list-text">Technology Enabled Learning</span>
                      </li>
                      <li className="elementor-icon-list-item">
                        <span className="elementor-icon-list-icon">
                          <i aria-hidden="true" className="fas fa-check-circle"></i>
                        </span>
                        <span className="elementor-icon-list-text">Differential Assessments</span>
                      </li>
                      <li className="elementor-icon-list-item">
                        <span className="elementor-icon-list-icon">
                          <i aria-hidden="true" className="fas fa-check-circle"></i>
                        </span>
                        <span className="elementor-icon-list-text">Fun &amp; Frolic Fridays</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Video */}
            <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-74bceba" data-id="74bceba" data-element_type="column">
              <div className="elementor-widget-wrap elementor-element-populated">
                <div 
                  className="elementor-element elementor-element-8329749 elementor-widget elementor-widget-video" 
                  data-id="8329749" 
                  data-element_type="widget" 
                  data-settings={JSON.stringify({
                    youtube_url: "https://youtu.be/ahc3hI0h3vE",
                    autoplay: "yes",
                    play_on_mobile: "yes",
                    video_type: "youtube"
                  })}
                  data-widget_type="video.default"
                >
                  <div className="elementor-widget-container">
                    <div className="elementor-wrapper elementor-open-inline">
                      <iframe 
                        className="elementor-video" 
                        frameBorder="0" 
                        allowFullScreen="" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        referrerPolicy="strict-origin-when-cross-origin" 
                        title="A Contemporary Learning Model for Higher Education: FRIYAY | Arjun Singar (Pundit Singri) | TEDxRVCE" 
                        width="640" 
                        height="360" 
                        src="https://www.youtube.com/embed/ahc3hI0h3vE?controls=0&rel=0&playsinline=1&cc_load_policy=0&autoplay=1&mute=1&enablejsapi=1&origin=https%3A%2F%2Fcreaaacademy.org&widgetid=1&forigin=https%3A%2F%2Fcreaaacademy.org%2Ffriyay%2F&aoriginsup=1&gporigin=https%3A%2F%2Fcreaaacademy.org%2Fcbsc-curriculum%2F&vf=6" 
                        id="widget2"
                      ></iframe>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Friyay;
