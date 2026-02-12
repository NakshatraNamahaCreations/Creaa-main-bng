import './FourthRowSection.css';

const FourthRowSection = () => {
  return (
    <section className="fourth-row-section">
      <div className="fourth-row-container">
        <div className="fourth-row-column fourth-row-column-1">
          {/* Empty first column */}
        </div>
        
        <div className="fourth-row-column fourth-row-column-2">
          <div className="fourth-row-widget-wrap">
            <div className="fourth-row-heading">
              <h2 className="fourth-row-title">Project Based & Experiential Learning</h2>
            </div>
            <div className="fourth-row-heading">
              <h2 className="fourth-row-title fourth-row-subtitle">
                Project Based & Experiential Learning is an innovative approach that engages students in hands-on experiences and collaborative projects to deepen their understanding and practical application of academic concepts.
              </h2>
            </div>
          </div>
        </div>
        
        <div className="fourth-row-column fourth-row-column-3">
          {/* Empty third column */}
        </div>
      </div>
      
    </section>
  );
};

export default FourthRowSection;