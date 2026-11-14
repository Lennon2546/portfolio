import "./styles/Work.css";

const Work = () => {
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Show<span>reel</span>
        </h2>
        <div className="showreel-player" data-cursor="disable">
          <video
            src="/videos/ra.mp4#t=0.1"
            controls
            preload="metadata"
            playsInline
          ></video>
        </div>
      </div>
    </div>
  );
};

export default Work;
