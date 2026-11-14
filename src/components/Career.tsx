import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Video Editor</h4>
                <h5>Self-employed · 2024 – 2025</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Edited videos for independent clients, taking raw footage through
              cutting, color grading, audio and motion graphics to a finished,
              polished final cut.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Video Editor</h4>
                <h5>Visora · 2025 – 2026</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Edited video projects for Visora, mainly in After Effects,
              handling cutting and pacing, color grading, sound design and
              motion graphics while meeting project deadlines.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
