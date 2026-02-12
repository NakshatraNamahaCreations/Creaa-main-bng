import { Link } from 'react-router-dom';
import Gallery1 from '../assets/gallery/gallery1.jpg';
import Gallery2 from '../assets/gallery/gallery2.jpg';
import Gallery3 from '../assets/gallery/gallery3.jpg';
import Gallery4 from '../assets/gallery/gallery4.jpg';
import Gallery5 from '../assets/gallery/gallery5.png';
import Gallery6 from '../assets/gallery/gallery6.jpg';
import ParticlesImage from '../assets/gallery/particles-11.png';
import './GallerySection.css';

const GallerySection = () => {
  const galleryImages = [
    { src: Gallery1, alt: "School Event 1" },
    { src: Gallery2, alt: "School Event 2" },
    { src: Gallery3, alt: "School Event 3" },
    { src: Gallery4, alt: "School Event 4" },
    { src: Gallery5, alt: "School Event 5" },
    { src: Gallery6, alt: "School Event 6" }
  ];

  return (
    <section className="gallery-section">
      <div className="gallery-container">
        {/* Section Title */}
        <div className="gallery-header">
          <h2 className="gallery-title" >OUR GALLERY</h2>
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <div key={index} className="gallery-item">
              <img 
                src={image.src} 
                alt={image.alt}
                className="gallery-image"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="gallery-footer">
          <Link to="/gallery" className="view-more-button">
            VIEW MORE
          </Link>
        </div>

      </div>
      
      {/* Decorative Particles */}
      <div className="gallery-particles">
        <img 
          src={ParticlesImage} 
          alt="Decorative particles" 
          className="particles-decoration"
        />
      </div>
    </section>
  );
};

export default GallerySection;
