import FadeInSection from "../fade-in-section/FadeInSection";
import colorImg from "../../assets/profile-image.png";
import mapPin from "../../assets/map-pin.svg";
import './AboutMe.css'

export default function AboutMe() {
  return (
    <section id="about" className="about-container">

      <FadeInSection direction="left">
        <div className="about-image-wrapper">
          <div
            className="about-image"
            style={{
              "--color-img": `url(${colorImg})`
            } as React.CSSProperties}
          />
        </div>
      </FadeInSection>

      <FadeInSection direction="right">
        <div className="about-text">
          <h1>About Me</h1>
          <p>
            Hi, I'm Kalyah McKesey, a third-year Computer Systems 
            Engineering student who enjoys building software that 
            turns complex problems into practical tools. I'm usually 
            balancing school, side projects, and co-op terms while 
            exploring new technologies and finding excuses to build things.
            <br /><br />
            I have hands-on experience in software development, 
            automation, AI-powered applications, and cloud-based systems, 
            with a particular interest in products that make data easier to 
            understand and act on.
            <br /><br />
            When I'm not coding, I'm probably redesigning something that 
            worked perfectly fine before I touched it, or debating what 
            would actually happen if someone fell into a black hole.
            <br /><br />
          </p>

        </div>
        <div className="location-pill">
          <img src={mapPin} alt="Location Icon" className="location-icon" />
          <span>Ontario, Canada</span>
        </div>

      </FadeInSection>

    </section>
  );
}
