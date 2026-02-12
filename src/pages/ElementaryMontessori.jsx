import banner2 from '../assets/homebanner/banner2.jpeg';
import elementary1 from '../assets/elementmontessari/elementary1.jpg';
import element2 from '../assets/elementmontessari/element2.jpg';
import element3 from '../assets/elementmontessari/eleement3.jpg';
import element4 from '../assets/elementmontessari/element4.jpg';
import element5 from '../assets/elementmontessari/element5.jpg';
import './ElementaryMontessori.css';

const ElementaryMontessori = () => {
  return (
    <div className="elementary-montessori-page">
      {/* Banner Section */}
      <div className="elementary-banner-section">
        <div 
          className="elementary-banner-image"
          style={{ backgroundImage: `url(${banner2})` }}
        >
          <div className="elementary-banner-overlay"></div>
          <div className="elementary-heading-wrapper">
            <h2 className="elementor-heading-title elementary-title">
              Elementary Montessori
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
                    width="250"
                    height="150"
                    src={elementary1}
                    className="attachment-large size-large wp-image-1414"
                    alt="Elementary Montessori"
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
                    The Elementary program at CREAA is for students aged six to twelve years. The program aims to guide students to channelize their curiosity to learn through exploration, orientation, imagination, repetition, precision and communication. Lessons and materials are multi-sensory, dramatic, and impressionistic in nature, designed to ignite the imagination and curiosity of young students. The Elementary Montessori Curriculum is dually thematic and integrated. It merges subjects like Physics, Geography, History, Biology, and Chemistry. The curriculum involves a study of the physical universe along with Biology and Chemistry, which belong to the world of Nature and human experiences. A core principle is that each lesson in turn leads to multiple new lessons.
                  </h2>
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
              <div className="elementor-element elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="environments-title">
                    The four primary environments in a Montessori classroom are:
                  </h2>
                </div>
              </div>
              
              <div className="elementor-element elementor-element-c20c52e elementor-align-left elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list">
                <div className="elementor-widget-container">
                  <ul className="elementor-icon-list-items">
                    <li className="elementor-icon-list-item">
                      <span className="elementor-icon-list-icon">
                        <i aria-hidden="true" className="icon icon-open-book"></i>
                      </span>
                      <span className="elementor-icon-list-text">Mathematics</span>
                    </li>
                    <li className="elementor-icon-list-item">
                      <span className="elementor-icon-list-icon">
                        <i aria-hidden="true" className="icon icon-open-book"></i>
                      </span>
                      <span className="elementor-icon-list-text">Language</span>
                    </li>
                    <li className="elementor-icon-list-item">
                      <span className="elementor-icon-list-icon">
                        <i aria-hidden="true" className="icon icon-open-book"></i>
                      </span>
                      <span className="elementor-icon-list-text">Science, Geography and History</span>
                    </li>
                    <li className="elementor-icon-list-item">
                      <span className="elementor-icon-list-icon">
                        <i aria-hidden="true" className="icon icon-open-book"></i>
                      </span>
                      <span className="elementor-icon-list-text">Arts</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="green-bar"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Mathematics Section */}
      <div className="elementor-section elementor-section-boxed mathematics-section">
        <div className="elementor-container elementor-column-gap-default">
          {/* Left Column - Text Content */}
          <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-28f5f9f animated fadeInLeft">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-b189f37 elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="mathematics-heading">MATHEMATICS</h2>
                </div>
              </div>
              <div className="elementor-element elementor-element-f6bc26a elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title elementor-size-default mathematics-description">
                    Montessori students are exposed to the study of the basics of Algebra, Geometry, Statistics and Logic. Arithmetic is the Science of computing. By using positive real numbers and sensorial experiences, the concepts are instilled into the minds of the children at an early age. Mathematics helps in creating a strong base for the cognitive development in children. It also prepares them to develop abstract thinking through the use of learning materials that help to establish these abstract concepts very clearly.
                  </h2>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Image with Green Background */}
          <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-b0f24dd animated fadeInRight">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-c29ad7f elementor-widget elementor-widget-image">
                <div className="elementor-widget-container">
                  <img 
                    decoding="async" 
                    width="450" 
                    height="250" 
                    src={element2}
                    className="attachment-large size-large wp-image-1480 mathematics-image"
                    alt="Mathematics Classroom"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Language Section */}
      <div className="elementor-section elementor-section-boxed language-section">
        <div className="elementor-container elementor-column-gap-default">
          {/* Left Column - Image with Orange Background */}
          <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-lang-image animated fadeInLeft">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-lang-img-widget elementor-widget elementor-widget-image">
                <div className="elementor-widget-container">
                  <img 
                    decoding="async" 
                    width="450" 
                    height="250" 
                    src={element3}
                    className="attachment-large size-large wp-image-1480 language-image"
                    alt="Language Classroom"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Text Content */}
          <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-lang-text animated fadeInRight">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-lang-heading elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="language-heading">LANGUAGE</h2>
                </div>
              </div>
              <div className="elementor-element elementor-element-lang-desc elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title elementor-size-default language-description">
                    Dr Maria Montessori refers to language as a 'psychic organ', which a child must build from scratch to the whole of Human achievement. In the Montessori method, children learn writing before reading. This helps children to explore drawing and forming of letters. Language is made available to children in natural and exciting form, yet it is controlled as well as playful and in tune with each child. In the language area, a large variety of reading readiness material for phonetic analysis, word attack skills and reading, as well as materials for the refinement of motor control for writing are made available to the children.
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Science, Geography and History Section */}
      <div className="elementor-section elementor-section-boxed science-section">
        <div className="elementor-container elementor-column-gap-default">
          {/* Left Column - Text Content */}
          <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-science-text animated fadeInLeft">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-science-heading elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="science-heading">SCIENCE, GEOGRAPHY AND HISTORY</h2>
                </div>
              </div>
              <div className="elementor-element elementor-element-science-desc elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title elementor-size-default science-description">
                    The scope of the Montessori science curriculum includes an in-depth preview to subjects like Botany, Zoology, Chemistry, Physics, Geology and Astronomy. This approach triggers the fascination of the Universe in the young minds of children and helps them to develop and interest in the discovery of the world and nature. The Nature Table displays plants, animal and experiments. It helps children to understand the natural environment and introduces them to the concept of Science.
                  </h2>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Image with Yellow Background */}
          <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-science-image animated fadeInRight">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-science-img-widget elementor-widget elementor-widget-image">
                <div className="elementor-widget-container">
                  <img 
                    decoding="async" 
                    width="450" 
                    height="250" 
                    src={element4}
                    className="attachment-large size-large wp-image-1480 science-image"
                    alt="Science Classroom"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Arts Section */}
      <div className="elementor-section elementor-section-boxed arts-section">
        <div className="elementor-container elementor-column-gap-default">
          {/* Left Column - Image with Green Background */}
          <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-arts-image animated fadeInLeft">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-arts-img-widget elementor-widget elementor-widget-image">
                <div className="elementor-widget-container">
                  <img 
                    decoding="async" 
                    width="450" 
                    height="250" 
                    src={element5}
                    className="attachment-large size-large wp-image-1480 arts-image"
                    alt="Arts Classroom"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Text Content */}
          <div className="elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-arts-text animated fadeInRight">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="elementor-element elementor-element-arts-heading elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="arts-heading">ARTS</h2>
                </div>
              </div>
              <div className="elementor-element elementor-element-arts-desc elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title elementor-size-default arts-description">
                    Children are introduced to various facets of art through materials, audio visuals, music and movement. Theatre and Library are also vital instruction medium to introduce children to arts.
                  </h2>
                </div>
              </div>
              <div className="elementor-element elementor-element-arts-note elementor-widget elementor-widget-heading">
                <div className="elementor-widget-container">
                  <h2 className="elementor-heading-title elementor-size-default arts-note">
                    Note: Before admitting your child to the CREAA, we request parents to take a tour of our school and observe our children at work and the materials in their respective environments.
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ElementaryMontessori;
