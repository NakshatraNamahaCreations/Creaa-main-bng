import { useEffect, useRef } from 'react';
import banner2 from '../assets/homebanner/banner2.jpeg';
import mandatory1 from '../assets/mandatory/mandatory1.jpg';
import mandatory2 from '../assets/mandatory/mandatory2.jpg';
import mandatory3 from '../assets/mandatory/mandatory3.jpg';
import mandatory4 from '../assets/mandatory/mandatory4.jpg';
import mandatory5 from '../assets/mandatory/mandatory5.jpg';
import mandatory6 from '../assets/mandatory/mandatory6.jpg';
import mandatory7 from '../assets/mandatory/mandatory7.jpg';
import mandatory8 from '../assets/mandatory/mandatory8.jpg';
import mandatory9 from '../assets/mandatory/mandatory9.jpg';
import mandatory10 from '../assets/mandatory/mandatory10.jpg';
import crea1 from '../assets/crea_pdf/crea1.pdf';
import crea2 from '../assets/crea_pdf/crea2.pdf';
import crea3 from '../assets/crea_pdf/crea3.pdf';
import crea4 from '../assets/crea_pdf/crea4.pdf';
import crea5 from '../assets/crea_pdf/crea5.pdf';
import crea6 from '../assets/crea_pdf/crea6.pdf';
import crea7 from '../assets/crea_pdf/crea7.pdf';
import crea8 from '../assets/crea_pdf/crea8.pdf';
import crea9 from '../assets/crea_pdf/crea9.pdf';
import crea10 from '../assets/crea_pdf/crea10.pdf';
import crea_result2 from '../assets/crea_result/crea_result2.pdf';
import crea_result3 from '../assets/crea_result/crea_result3.pdf';
import crea_result4 from '../assets/crea_result/crea_result4.pdf';
import crea_result5 from '../assets/crea_result/crea_result5.pdf';
import './MandatoryDisclosure.css';

const MandatoryDisclosure = () => {
  const sectionRefs = useRef([]);
  const imageSectionRefs = useRef([]);

  useEffect(() => {
    // Intersection Observer for sections
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    // Intersection Observer for image sections
    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px',
      }
    );

    // Observe all sections
    sectionRefs.current.forEach((ref) => {
      if (ref) sectionObserver.observe(ref);
    });

    // Observe all image sections
    imageSectionRefs.current.forEach((ref) => {
      if (ref) imageObserver.observe(ref);
    });

    return () => {
      sectionRefs.current.forEach((ref) => {
        if (ref) sectionObserver.unobserve(ref);
      });
      imageSectionRefs.current.forEach((ref) => {
        if (ref) imageObserver.unobserve(ref);
      });
    };
  }, []);

  return (
    <div className="mandatory-disclosure-page">
      {/* Banner Section */}
      <div className="mandatory-disclosure-banner-section">
        <div 
          className="mandatory-disclosure-banner-image"
          style={{ backgroundImage: `url(${banner2})` }}
        >
          <div className="mandatory-disclosure-banner-overlay"></div>
          <div className="mandatory-disclosure-heading-wrapper">
            <h2 className="elementor-heading-title mandatory-disclosure-title">
              MANDATORY DISCLOSURE
            </h2>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="content-wrapper">
        <div className="container2">
          {/* Section 1: General Information */}
          <div className="section" ref={(el) => (sectionRefs.current[0] = el)}>
            <h2 className="section-title">1 : GENERAL INFORMATION</h2>
            
            <div className="table-container">
              <div className="table-wrapper">
                <div className="table-row header-row">
                  <div className="table-col col-1">SL NO.</div>
                  <div className="table-col col-2">INFORMATION</div>
                  <div className="table-col col-3">DETAILS</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">01</div>
                  <div className="table-col col-2">NAME OF THE SCHOOL</div>
                  <div className="table-col col-3">CREAA ACADEMY FOR LEARNING</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">02</div>
                  <div className="table-col col-2">AFFILIATION NO. (IF APPLICABLE)</div>
                  <div className="table-col col-3">830755</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">03</div>
                  <div className="table-col col-2">SCHOOL CODE (IF APPLICABLE)</div>
                  <div className="table-col col-3">45671</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">04</div>
                  <div className="table-col col-2">COMPLETE ADDRESS WITH PIN CODE</div>
                  <div className="table-col col-3">#85/2, 11th 'A' Cross, Balaji Layout, Vajarahalli, Kanakapura Main Road, Bengaluru - 5600109.</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">05</div>
                  <div className="table-col col-2">PRINCIPAL NAME & QUALIFICATION</div>
                  <div className="table-col col-3">Mrs. Usha R<br />M.Com, B.Ed</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">06</div>
                  <div className="table-col col-2">SCHOOL EMAIL ID</div>
                  <div className="table-col col-3">creaaacademy@gmail.com</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">07</div>
                  <div className="table-col col-2">CONTACT DETAILS (LANDLINE/MOBILE)</div>
                  <div className="table-col col-3">93412 28943/7022414926</div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Documents and Information */}
          <div className="section" ref={(el) => (sectionRefs.current[1] = el)}>
            <h2 className="section-title">2 : DOCUMENTS AND INFORMATION</h2>
            
            <div className="table-container">
              <div className="table-wrapper">
                <div className="table-row header-row">
                  <div className="table-col col-1">SL NO.</div>
                  <div className="table-col col-2">DOCUMENTS/INFORMATION</div>
                  <div className="table-col col-3">DETAILS</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">01</div>
                  <div className="table-col col-2">COPIES OF AFFILIATION LETTER</div>
                  <div className="table-col col-3">
                    <a href={crea1} className="document-link" target="_blank" rel="noopener noreferrer">Click Here</a>
                  </div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">02</div>
                  <div className="table-col col-2">COPIES OF TRUST DEED</div>
                  <div className="table-col col-3">
                  <a href={crea2} className="document-link" target="_blank" rel="noopener noreferrer">Click Here</a>
                  </div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">03</div>
                  <div className="table-col col-2">COPY OF NO OBJECTION CERTIFICATE (NOC) ISSUED, BY THE STATE GOVT./UT</div>
                  <div className="table-col col-3">
                    <a href={crea3} className="document-link" target="_blank" rel="noopener noreferrer">Click Here</a>
                  </div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">04</div>
                  <div className="table-col col-2">GOVERNMENT ORDER FOR SHIFTING OF THE SCHOOL CAMPUS</div>
                  <div className="table-col col-3">
                    <a href={crea4} className="document-link" target="_blank" rel="noopener noreferrer">Click Here</a>
                  </div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">05</div>
                  <div className="table-col col-2">COPY OF RECOGNITION CERTIFICATE</div>
                  <div className="table-col col-3">
                    <a href={crea5} className="document-link" target="_blank" rel="noopener noreferrer">Click Here</a>
                  </div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">06</div>
                  <div className="table-col col-2">COPY OF VALID BUILDING SAFETY CERTIFICATE AS PER THE NATIONAL BUILDING CODE</div>
                  <div className="table-col col-3">
                    <a href={crea6} className="document-link" target="_blank" rel="noopener noreferrer">Click Here</a>
                  </div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">07</div>
                  <div className="table-col col-2">COPY OF VALID FIRE SAFETY CERTIFICATE ISSUED BY THE COMPETENT AUTHORITY</div>
                  <div className="table-col col-3">
                    <a href={crea7} className="document-link" target="_blank" rel="noopener noreferrer">Click Here</a> 
                  </div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">08</div>
                  <div className="table-col col-2">COPIES OF VALID WATER, HEALTH AND SANITATION CERTIFICATES</div>
                  <div className="table-col col-3">
                   <a href={crea8} className= "document-link" target="_blank" rel="noopener noreferrer">Click Here</a>
                  </div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">09</div>
                  <div className="table-col col-2">LAND CERTIFICATE</div>
                  <div className="table-col col-3">
                    <a href={crea9} className="document-link" target="_blank" rel="noopener noreferrer">Click Here</a>
                  </div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">10</div>
                  <div className="table-col col-2">DEO CERTIFICATE / SELF-UNDERTAKING CERTIFICATE.</div>
                  <div className="table-col col-3">
                    <a href={crea10} className="document-link" target="_blank" rel="noopener noreferrer">Click Here</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Result and Academics */}
          <div className="section" ref={(el) => (sectionRefs.current[2] = el)}>
            <h2 className="section-title">3 : RESULT AND ACADEMICS</h2>
            
            <div className="table-container">
              <div className="table-wrapper">
                <div className="table-row header-row">
                  <div className="table-col col-1">SL NO.</div>
                  <div className="table-col col-2">DOCUMENTS/INFORMATION</div>
                  <div className="table-col col-3">UPLOAD DOCUMENTS</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">01</div>
                  <div className="table-col col-2">FEE STRUCTURE OF THE SCHOOL</div>
                  <div className="table-col col-3">
                    <a href="https://creaaacademy.org/wp-content/uploads/2023/09/Fees-Structure-2023-24.pdfs" className="document-link">Click Here</a>
                  </div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">02</div>
                  <div className="table-col col-2">ANNUAL ACADEMIC CALENDAR.</div>
                  <div className="table-col col-3">
                    <a href={crea_result2} className="document-link" target="_blank" rel="noopener noreferrer">Click Here</a>
                  </div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">03</div>
                  <div className="table-col col-2">LIST OF SCHOOL MANAGEMENT COMMITTEE (SMC)</div>
                  <div className="table-col col-3">
                    <a href={crea_result3} className="document-link" target="_blank" rel="noopener noreferrer">Click Here</a>
                  </div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">04</div>
                  <div className="table-col col-2">PARENTS TEACHERS ASSOCIATION</div>
                  <div className="table-col col-3">
                    <a href={crea_result4} className="document-link" target="_blank" rel="noopener noreferrer">Click Here</a>
                  </div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">05</div>
                  <div className="table-col col-2">LAST THREE-YEAR RESULT OF THE BOARD EXAMINATION AS PER APPLICABILITY</div>
                  <div className="table-col col-3">
                  <a href={crea_result5} className="document-link" target="_blank" rel="noopener noreferrer">Click Here</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Result Class X */}
          <div className="section" ref={(el) => (sectionRefs.current[3] = el)}>
            <h2 className="section-title">RESULT CLASS: X</h2>
            
            <div className="table-container">
              <div className="table-wrapper">
                <div className="table-row header-row">
                  <div className="table-col col-1">SL NO.</div>
                  <div className="table-col col-2">Year</div>
                  <div className="table-col col-3">No. of Registered Students</div>
                  <div className="table-col col-4">No. of Students Passed</div>
                  <div className="table-col col-5">Pass Percentage</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">01</div>
                  <div className="table-col col-2">2018-2019</div>
                  <div className="table-col col-3">11</div>
                  <div className="table-col col-4">11</div>
                  <div className="table-col col-5">100%</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">02</div>
                  <div className="table-col col-2">2019-2020</div>
                  <div className="table-col col-3">20</div>
                  <div className="table-col col-4">20</div>
                  <div className="table-col col-5">100%</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">03</div>
                  <div className="table-col col-2">2020-2021</div>
                  <div className="table-col col-3">28</div>
                  <div className="table-col col-4">28</div>
                  <div className="table-col col-5">100%</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">04</div>
                  <div className="table-col col-2">2021-2022</div>
                  <div className="table-col col-3">12</div>
                  <div className="table-col col-4">12</div>
                  <div className="table-col col-5">100%</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">05</div>
                  <div className="table-col col-2">2022-2023</div>
                  <div className="table-col col-3">07</div>
                  <div className="table-col col-4">07</div>
                  <div className="table-col col-5">100%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 5: Result Class XI */}
          <div className="section" ref={(el) => (sectionRefs.current[4] = el)}>
            <h2 className="section-title">RESULT CLASS: XI</h2>
            
            <div className="table-container">
              <div className="table-wrapper">
                <div className="table-row header-row">
                  <div className="table-col col-year">Year</div>
                  <div className="table-col col-registered">No. of Registered Students</div>
                  <div className="table-col col-passed">No. of Students Passed</div>
                  <div className="table-col col-percentage">Pass Percentage</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-year">-</div>
                  <div className="table-col col-registered">-</div>
                  <div className="table-col col-passed">NA</div>
                  <div className="table-col col-percentage">-</div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 6: Staff (Teaching) */}
          <div className="section" ref={(el) => (sectionRefs.current[5] = el)}>
            <h2 className="section-title">D. STAFF (TEACHING)</h2>
            
            <div className="table-container">
              <div className="table-wrapper">
                <div className="table-row header-row">
                  <div className="table-col col-1">SL NO.</div>
                  <div className="table-col col-2">INFORMATION</div>
                  <div className="table-col col-3">DETAILS</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">01</div>
                  <div className="table-col col-2">PRINCIPAL</div>
                  <div className="table-col col-3" style={{textAlign:"center"}}>01</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">02</div>
                  <div className="table-col col-2">TOTAL NO. OF TEACHERS</div>
                  <div className="table-col col-3" style={{textAlign:"center"}}>20</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1"></div>
                  <div className="table-col col-2">PGT</div>
                  <div className="table-col col-3" style={{textAlign:"center"}}>07</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1"></div>
                  <div className="table-col col-2">PRT</div>
                  <div className="table-col col-3" style={{textAlign:"center"}}>08</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1"></div>
                  <div className="table-col col-2">TGT</div>
                  <div className="table-col col-3" style={{textAlign:"center"}}>05</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1"></div>
                  <div className="table-col col-2">PTI(PET)</div>
                  <div className="table-col col-3" style={{textAlign:"center"}}> 02</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1"></div>
                  <div className="table-col col-2">Librarian</div>
                  <div className="table-col col-3" style={{textAlign:"center"}}>01</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1"></div>
                  <div className="table-col col-2">Yoga Instructor & Wellness Teacher</div>
                  <div className="table-col col-3" style={{textAlign:"center"}}>01</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1"></div>
                  <div className="table-col col-2">Art Instructor</div>
                  <div className="table-col col-3" style={{textAlign:"center"}}>01</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">03</div>
                  <div className="table-col col-2">TEACHERS SECTION RATIO</div>
                  <div className="table-col col-3" style={{textAlign:"center"}}>1:1.5</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">04</div>
                  <div className="table-col col-2">Counselor</div>
                  <div className="table-col col-3" style={{textAlign:"center"}}>01</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">05</div>
                  <div className="table-col col-2">Special Educator</div>
                  <div className="table-col col-3" style={{textAlign:"center"}}>01</div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 7: School Infrastructure */}
          <div className="section" ref={(el) => (sectionRefs.current[6] = el)}>
            <h2 className="section-title">E. SCHOOL INFRASTRUCTURE</h2>
            
            <div className="table-container">
              <div className="table-wrapper">
                <div className="table-row header-row">
                  <div className="table-col col-1">SL NO.</div>
                  <div className="table-col col-2">INFORMATION</div>
                  <div className="table-col col-3" >DETAILS</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">01</div>
                  <div className="table-col col-2">TOTAL CAMPUS AREA OF THE SCHOOL (IN SQUARE FT)</div>
                  <div className="table-col col-3" style={{paddingLeft:"100px"}}>2787.0192 SQ. MTS FOR CAMPUS AREA</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">02</div>
                  <div className="table-col col-2">NO. AND SIZE OF THE CLASS ROOMS (IN SQUARE FT)</div>
                  <div className="table-col col-3" style={{paddingLeft:"100px"}}>10 Each 50 SQ. MTS FOR CLASSROOMS</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">03</div>
                  <div className="table-col col-2">No. AND SIZE OF LABORATORIES</div>
                  <div className="table-col col-3" style={{paddingLeft:"100px"}}>59 Sq mtrs.</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1"></div>
                  <div className="table-col col-2">I. COMPOSITE LAB</div>
                  <div className="table-col col-3" style={{paddingLeft:"100px"}}>56 Sq mtrs.</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1"></div>
                  <div className="table-col col-2">2. COMPUTER LAB</div>
                  <div className="table-col col-3" style={{paddingLeft:"100px"}}>48 Sq mtrs.</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1"></div>
                  <div className="table-col col-2">3. MATH LAB</div>
                  <div className="table-col col-3" style={{paddingLeft:"100px"}}>YES</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">04</div>
                  <div className="table-col col-2">INTERNET FACILITY (Y/N)</div>
                  <div className="table-col col-3" style={{paddingLeft:"100px"}}>14</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">05</div>
                  <div className="table-col col-2">NO. OF GIRLS TOILETS</div>
                  <div className="table-col col-3" style={{paddingLeft:"100px"}}>14</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">06</div>
                  <div className="table-col col-2">NO. OF BOYS TOILETS</div>
                  <div className="table-col col-3" style={{paddingLeft:"100px"}}>14</div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">07</div>
                  <div className="table-col col-2">LINK OF YOUTUBE VIDEO OF THE INSPECTION OF SCHOOL COVERING THE INFRASTRUCTURE OF THE SCHOOL</div>
                  <div className="table-col col-3" style={{paddingLeft:"100px"}}></div>
                </div>
                
                <div className="table-row">
                  <div className="table-col col-1">08</div>
                  <div className="table-col col-2">Photo of the New building at new site</div>
                  <div className="table-col col-3" style={{paddingLeft:"100px"}}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Images Section */}
          <section className="images-section" ref={(el) => (imageSectionRefs.current[0] = el)}>
            <div className="images-container">
              <div className="image-column">
                <div className="image-widget">
                  <div className="image-widget-container">
                    <h2 className="image-heading">School name board</h2>
                  </div>
                </div>
                <div className="image-widget">
                  <div className="image-widget-container">
                    <img 
                      src={mandatory1} 
                      alt="School name board" 
                      className="school-image"
                    />
                  </div>
                </div>
              </div>

              <div className="image-column">
                <div className="image-widget">
                  <div className="image-widget-container">
                    <h2 className="image-heading">School Front View</h2>
                  </div>
                </div>
                <div className="image-widget">
                  <div className="image-widget-container">
                    <img 
                      src={mandatory2} 
                      alt="School Front View" 
                      className="school-image"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Images Section 2: Composite Lab and Library */}
          <section className="images-section" ref={(el) => (imageSectionRefs.current[1] = el)}>
            <div className="images-container">
              <div className="image-column">
                <div className="image-widget">
                  <div className="image-widget-container">
                    <h2 className="image-heading">Composite Lab (Science lab)</h2>
                  </div>
                </div>
                <div className="image-widget">
                  <div className="image-widget-container">
                    <img 
                      src={mandatory3} 
                      alt="Composite Lab (Science lab)" 
                      className="school-image"
                    />
                  </div>
                </div>
              </div>

              <div className="image-column">
                <div className="image-widget">
                  <div className="image-widget-container">
                    <h2 className="image-heading">Library Room</h2>
                  </div>
                </div>
                <div className="image-widget">
                  <div className="image-widget-container">
                    <img 
                      src={mandatory4} 
                      alt="Library Room" 
                      className="school-image"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Images Section 3: Playground */}
          <section className="images-section" ref={(el) => (imageSectionRefs.current[2] = el)}>
            <div className="images-container">
              <div className="image-column">
                <div className="image-widget">
                  <div className="image-widget-container">
                    <h2 className="image-heading">Computer Lab</h2>
                  </div>
                </div>
                <div className="image-widget">
                  <div className="image-widget-container">
                    <img 
                      src={mandatory5} 
                      alt="Playground basketball" 
                      className="school-image"
                    />
                  </div>
                </div>
              </div>

              <div className="image-column">
                <div className="image-widget">
                  <div className="image-widget-container">
                    <h2 className="image-heading">CWSN Toilet</h2>
                  </div>
                </div>
                <div className="image-widget">
                  <div className="image-widget-container">
                    <img 
                      src={mandatory6} 
                      alt="Football ground" 
                      className="school-image"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Images Section 4 */}
          <section className="images-section" ref={(el) => (imageSectionRefs.current[3] = el)}>
            <div className="images-container">
              <div className="image-column">
                <div className="image-widget">
                  <div className="image-widget-container">
                    <h2 className="image-heading">Playground basketball</h2>
                  </div>
                </div>
                <div className="image-widget">
                  <div className="image-widget-container">
                    <img 
                      src={mandatory7} 
                      alt="Image 7" 
                      className="school-image"
                    />
                  </div>
                </div>
              </div>

              <div className="image-column">
                <div className="image-widget">
                  <div className="image-widget-container">
                    <h2 className="image-heading">Football ground</h2>
                  </div>
                </div>
                <div className="image-widget">
                  <div className="image-widget-container">
                    <img 
                      src={mandatory8} 
                      alt="Image 8" 
                      className="school-image"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Images Section 5 */}
          <section className="images-section" ref={(el) => (imageSectionRefs.current[4] = el)}>
            <div className="images-container">
              <div className="image-column">
                <div className="image-widget">
                  <div className="image-widget-container">
                    <h2 className="image-heading">Classroom</h2>
                  </div>
                </div>
                <div className="image-widget">
                  <div className="image-widget-container">
                    <img 
                      src={mandatory9} 
                      alt="Image 9" 
                      className="school-image"
                    />
                  </div>
                </div>
              </div>

              <div className="image-column">
                <div className="image-widget">
                  <div className="image-widget-container">
                    <h2 className="image-heading">Maths Lab</h2>
                  </div>
                </div>
                <div className="image-widget">
                  <div className="image-widget-container">
                    <img 
                      src={mandatory10} 
                      alt="Image 10" 
                      className="school-image"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default MandatoryDisclosure;

