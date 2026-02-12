import { useState } from 'react';
import banner2 from '../assets/homebanner/banner2.jpeg';
import annual1 from '../assets/annualday/annual1.jpg';
import annual2 from '../assets/annualday/annual2.jpg';
import annual3 from '../assets/annualday/annual3.jpg';
import annual4 from '../assets/annualday/annual4.jpg';
import annual5 from '../assets/annualday/annual5.jpg';
import annual6 from '../assets/annualday/annual6.jpg';
import christmas1 from '../assets/christmas/Christmas1.png';
import christmas2 from '../assets/christmas/Christmas2.jpg';
import christmas3 from '../assets/christmas/Christmas3.jpg';
import christmas4 from '../assets/christmas/Christmas4.jpg';
import christmas5 from '../assets/christmas/Christmas5.jpg';
import christmas6 from '../assets/christmas/Christmas6.jpg';
import independence1 from '../assets/independence_day/Independence1.jpg';
import independence2 from '../assets/independence_day/Independence2.jpg';
import independence3 from '../assets/independence_day/Independence3.jpg';
import independence4 from '../assets/independence_day/Independence4.jpg';
import independence5 from '../assets/independence_day/Independence5.jpg';
import independence6 from '../assets/independence_day/Independence6.jpg';
import './Gallery.css';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const annualDayImages = [
    { id: 1, src: annual1, title: 'Annual Day' },
    { id: 2, src: annual2, title: 'Annual Day' },
    { id: 3, src: annual3, title: 'Annual Day' },
    { id: 4, src: annual4, title: 'Annual Day' },
    { id: 5, src: annual5, title: 'Annual Day' },
    { id: 6, src: annual6, title: 'Annual Day' },
  ];

  const christmasImages = [
    { id: 1, src: christmas1, title: 'Christmas' },
    { id: 2, src: christmas2, title: 'Christmas' },
    { id: 3, src: christmas3, title: 'Christmas' },
    { id: 4, src: christmas4, title: 'Christmas' },
    { id: 5, src: christmas5, title: 'Christmas' },
    { id: 6, src: christmas6, title: 'Christmas' },
  ];

  const independenceDayImages = [
    { id: 1, src: independence1, title: 'Independence Day' },
    { id: 2, src: independence2, title: 'Independence Day' },
    { id: 3, src: independence3, title: 'Independence Day' },
    { id: 4, src: independence4, title: 'Independence Day' },
    { id: 5, src: independence5, title: 'Independence Day' },
    { id: 6, src: independence6, title: 'Independence Day' },
  ];

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="gallery-page">
      {/* Banner Section */}
      <div className="gallery-banner-section">
        <div 
          className="gallery-banner-image"
          style={{ backgroundImage: `url(${banner2})` }}
        >
          <div className="gallery-banner-overlay"></div>
          <div className="gallery-heading-wrapper">
            <h2 className="elementor-heading-title gallery-title1">
              GALLERY
            </h2>
          </div>
        </div>
      </div>

      {/* Annual Day Section */}
      <div className="gallery-content-section">
        <div className="elementor-container elementor-column-gap-default">
          <div className="elementor-widget-wrap elementor-element-populated">
            {/* Section Heading */}
            <div className="elementor-element elementor-element-47870962 elementor-widget elementor-widget-elementskit-heading" data-id="47870962" data-element_type="widget" data-widget_type="elementskit-heading.default">
              <div className="elementor-widget-container">
                <div className="ekit-wid-con">
                  <div className="ekit-heading elementskit-section-title-wraper center ekit_heading_tablet- ekit_heading_mobile-">
                    <h3 className="ekit-heading--title elementskit-section-title">Annual Day</h3>
                  </div>
                </div>
              </div>
            </div>

            {/* First Row of Images */}
            <section className="elementor-section elementor-inner-section elementor-element elementor-element-5d029316 elementor-section-boxed elementor-section-height-default elementor-section-height-default" data-id="5d029316" data-element_type="section">
              <div className="elementor-container elementor-column-gap-default">
                {annualDayImages.slice(0, 3).map((image, index) => (
                  <div key={image.id} className="elementor-column elementor-col-33 elementor-inner-column elementor-element" data-id={`4ff7a685-${index}`} data-element_type="column">
                    <div className="elementor-widget-wrap elementor-element-populated">
                      <div className="elementor-element elementor-widget elementor-widget-elementskit-team" data-id={`7b279bae-${index}`} data-element_type="widget" data-widget_type="elementskit-team.default">
                        <div className="elementor-widget-container">
                          <div className="ekit-wid-con">
                            <div className="small-gutters image-card-v3">
                              <div className="profile-image-card elementor-animation- ekit-team-img ekit-team-style-long_height_hover text-center">
                                <img 
                                  src={image.src} 
                                  alt={image.title}
                                  className="attachment-large size-large"
                                  width="450"
                                  height="300"
                                  loading={index === 0 ? "high" : "lazy"}
                                  decoding="async"
                                  onClick={() => openModal(image)}
                                />
                                <div className="hover-area">
                                  <div className="profile-body">
                                    <h2 className="profile-title">
                                      <a 
                                        aria-label="profile" 
                                        href="#"
                                        onClick={(e) => {
                                          e.preventDefault();
                                          openModal(image);
                                        }}
                                        className="ekit-team-popup"
                                      >
                                        {image.title}
                                      </a>
                                    </h2>
                                    <p className="profile-designation"></p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Second Row of Images */}
            <section className="elementor-section elementor-inner-section elementor-element elementor-element-49c1bb6b elementor-section-boxed elementor-section-height-default elementor-section-height-default" data-id="49c1bb6b" data-element_type="section">
              <div className="elementor-container elementor-column-gap-default">
                {annualDayImages.slice(3, 6).map((image, index) => (
                  <div key={image.id} className="elementor-column elementor-col-33 elementor-inner-column elementor-element" data-id={`53232b31-${index}`} data-element_type="column">
                    <div className="elementor-widget-wrap elementor-element-populated">
                      <div className="elementor-element elementor-widget elementor-widget-elementskit-team" data-id={`16bbac30-${index}`} data-element_type="widget" data-widget_type="elementskit-team.default">
                        <div className="elementor-widget-container">
                          <div className="ekit-wid-con">
                            <div className="small-gutters image-card-v3">
                              <div className="profile-image-card elementor-animation- ekit-team-img ekit-team-style-long_height_hover text-center">
                                <img 
                                  src={image.src} 
                                  alt={image.title}
                                  className="attachment-large size-large"
                                  width="450"
                                  height="300"
                                  loading="lazy"
                                  decoding="async"
                                  onClick={() => openModal(image)}
                                />
                                <div className="hover-area">
                                  <div className="profile-body">
                                    <h2 className="profile-title">
                                      <a 
                                        aria-label="profile" 
                                        href="#"
                                        onClick={(e) => {
                                          e.preventDefault();
                                          openModal(image);
                                        }}
                                        className="ekit-team-popup"
                                      >
                                        {image.title}
                                      </a>
                                    </h2>
                                    <p className="profile-designation"></p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Christmas Section */}
      <div className="gallery-content-section">
        <div className="elementor-container elementor-column-gap-default">
          <div className="elementor-widget-wrap elementor-element-populated">
            {/* Section Heading */}
            <div className="elementor-element elementor-element-47870962 elementor-widget elementor-widget-elementskit-heading" data-id="47870962" data-element_type="widget" data-widget_type="elementskit-heading.default">
              <div className="elementor-widget-container">
                <div className="ekit-wid-con">
                  <div className="ekit-heading elementskit-section-title-wraper center ekit_heading_tablet- ekit_heading_mobile-">
                    <h3 className="ekit-heading--title elementskit-section-title">Christmas</h3>
                  </div>
                </div>
              </div>
            </div>

            {/* First Row of Images */}
            <section className="elementor-section elementor-inner-section elementor-element elementor-element-5d029316 elementor-section-boxed elementor-section-height-default elementor-section-height-default" data-id="5d029316" data-element_type="section">
              <div className="elementor-container elementor-column-gap-default">
                {christmasImages.slice(0, 3).map((image, index) => (
                  <div key={image.id} className="elementor-column elementor-col-33 elementor-inner-column elementor-element" data-id={`4ff7a685-${index}`} data-element_type="column">
                    <div className="elementor-widget-wrap elementor-element-populated">
                      <div className="elementor-element elementor-widget elementor-widget-elementskit-team" data-id={`7b279bae-${index}`} data-element_type="widget" data-widget_type="elementskit-team.default">
                        <div className="elementor-widget-container">
                          <div className="ekit-wid-con">
                            <div className="small-gutters image-card-v3">
                              <div className="profile-image-card elementor-animation- ekit-team-img ekit-team-style-long_height_hover text-center">
                                <img 
                                  src={image.src} 
                                  alt={image.title}
                                  className="attachment-large size-large"
                                  width="450"
                                  height="300"
                                  loading={index === 0 ? "high" : "lazy"}
                                  decoding="async"
                                  onClick={() => openModal(image)}
                                />
                                <div className="hover-area">
                                  <div className="profile-body">
                                    <h2 className="profile-title">
                                      <a 
                                        aria-label="profile" 
                                        href="#"
                                        onClick={(e) => {
                                          e.preventDefault();
                                          openModal(image);
                                        }}
                                        className="ekit-team-popup"
                                      >
                                        {image.title}
                                      </a>
                                    </h2>
                                    <p className="profile-designation"></p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Second Row of Images */}
            <section className="elementor-section elementor-inner-section elementor-element elementor-element-49c1bb6b elementor-section-boxed elementor-section-height-default elementor-section-height-default" data-id="49c1bb6b" data-element_type="section">
              <div className="elementor-container elementor-column-gap-default">
                {christmasImages.slice(3, 6).map((image, index) => (
                  <div key={image.id} className="elementor-column elementor-col-33 elementor-inner-column elementor-element" data-id={`53232b31-${index}`} data-element_type="column">
                    <div className="elementor-widget-wrap elementor-element-populated">
                      <div className="elementor-element elementor-widget elementor-widget-elementskit-team" data-id={`16bbac30-${index}`} data-element_type="widget" data-widget_type="elementskit-team.default">
                        <div className="elementor-widget-container">
                          <div className="ekit-wid-con">
                            <div className="small-gutters image-card-v3">
                              <div className="profile-image-card elementor-animation- ekit-team-img ekit-team-style-long_height_hover text-center">
                                <img 
                                  src={image.src} 
                                  alt={image.title}
                                  className="attachment-large size-large"
                                  width="450"
                                  height="300"
                                  loading="lazy"
                                  decoding="async"
                                  onClick={() => openModal(image)}
                                />
                                <div className="hover-area">
                                  <div className="profile-body">
                                    <h2 className="profile-title">
                                      <a 
                                        aria-label="profile" 
                                        href="#"
                                        onClick={(e) => {
                                          e.preventDefault();
                                          openModal(image);
                                        }}
                                        className="ekit-team-popup"
                                      >
                                        {image.title}
                                      </a>
                                    </h2>
                                    <p className="profile-designation"></p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Independence Day Section */}
      <div className="gallery-content-section">
        <div className="elementor-container elementor-column-gap-default">
          <div className="elementor-widget-wrap elementor-element-populated">
            {/* Section Heading */}
            <div className="elementor-element elementor-element-47870962 elementor-widget elementor-widget-elementskit-heading" data-id="47870962" data-element_type="widget" data-widget_type="elementskit-heading.default">
              <div className="elementor-widget-container">
                <div className="ekit-wid-con">
                  <div className="ekit-heading elementskit-section-title-wraper center ekit_heading_tablet- ekit_heading_mobile-">
                    <h3 className="ekit-heading--title elementskit-section-title">Independence Day</h3>
                  </div>
                </div>
              </div>
            </div>

            {/* First Row of Images */}
            <section className="elementor-section elementor-inner-section elementor-element elementor-element-5d029316 elementor-section-boxed elementor-section-height-default elementor-section-height-default" data-id="5d029316" data-element_type="section">
              <div className="elementor-container elementor-column-gap-default">
                {independenceDayImages.slice(0, 3).map((image, index) => (
                  <div key={image.id} className="elementor-column elementor-col-33 elementor-inner-column elementor-element" data-id={`4ff7a685-${index}`} data-element_type="column">
                    <div className="elementor-widget-wrap elementor-element-populated">
                      <div className="elementor-element elementor-widget elementor-widget-elementskit-team" data-id={`7b279bae-${index}`} data-element_type="widget" data-widget_type="elementskit-team.default">
                        <div className="elementor-widget-container">
                          <div className="ekit-wid-con">
                            <div className="small-gutters image-card-v3">
                              <div className="profile-image-card elementor-animation- ekit-team-img ekit-team-style-long_height_hover text-center">
                                <img 
                                  src={image.src} 
                                  alt={image.title}
                                  className="attachment-large size-large"
                                  width="450"
                                  height="300"
                                  loading={index === 0 ? "high" : "lazy"}
                                  decoding="async"
                                  onClick={() => openModal(image)}
                                />
                                <div className="hover-area">
                                  <div className="profile-body">
                                    <h2 className="profile-title">
                                      <a 
                                        aria-label="profile" 
                                        href="#"
                                        onClick={(e) => {
                                          e.preventDefault();
                                          openModal(image);
                                        }}
                                        className="ekit-team-popup"
                                      >
                                        {image.title}
                                      </a>
                                    </h2>
                                    <p className="profile-designation"></p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Second Row of Images */}
            <section className="elementor-section elementor-inner-section elementor-element elementor-element-49c1bb6b elementor-section-boxed elementor-section-height-default elementor-section-height-default" data-id="49c1bb6b" data-element_type="section">
              <div className="elementor-container elementor-column-gap-default">
                {independenceDayImages.slice(3, 6).map((image, index) => (
                  <div key={image.id} className="elementor-column elementor-col-33 elementor-inner-column elementor-element" data-id={`53232b31-${index}`} data-element_type="column">
                    <div className="elementor-widget-wrap elementor-element-populated">
                      <div className="elementor-element elementor-widget elementor-widget-elementskit-team" data-id={`16bbac30-${index}`} data-element_type="widget" data-widget_type="elementskit-team.default">
                        <div className="elementor-widget-container">
                          <div className="ekit-wid-con">
                            <div className="small-gutters image-card-v3">
                              <div className="profile-image-card elementor-animation- ekit-team-img ekit-team-style-long_height_hover text-center">
                                <img 
                                  src={image.src} 
                                  alt={image.title}
                                  className="attachment-large size-large"
                                  width="450"
                                  height="300"
                                  loading="lazy"
                                  decoding="async"
                                  onClick={() => openModal(image)}
                                />
                                <div className="hover-area">
                                  <div className="profile-body">
                                    <h2 className="profile-title">
                                      <a 
                                        aria-label="profile" 
                                        href="#"
                                        onClick={(e) => {
                                          e.preventDefault();
                                          openModal(image);
                                        }}
                                        className="ekit-team-popup"
                                      >
                                        {image.title}
                                      </a>
                                    </h2>
                                    <p className="profile-designation"></p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Modal for Image View */}
      {selectedImage && (
        <div className="image-modal-overlay" onClick={closeModal}>
          <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="image-modal-close" onClick={closeModal}>
              <i className="fas fa-times"></i>
            </button>
            <img src={selectedImage.src} alt={selectedImage.title} className="image-modal-img" />
            <h2 className="image-modal-title">{selectedImage.title}</h2>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
