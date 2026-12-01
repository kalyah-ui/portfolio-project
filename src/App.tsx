import { StarsBackgroundAnimation } from "@/components/background-ui/StarsBackgroundAnimation";
import { NebulaClouds } from "@/components/background-ui/DustCloud";
import Navbar from './components/navbar/Navbar'
import FadeInSection from './components/fade-in-section/FadeInSection';
import Button from "./components/button/Button";
import MyProjects from './components/my-projects/MyProjects';
import AboutMe from './components/about-me/AboutMe';
import SkillsAnimation from "./components/skills/SkillsAnimation";
import ExperienceCatalog from "./components/experience/Experience";
import ContactMe from "./components/contact-me/ContactMe";
import profileImage from "./assets/hero-profile-image.jpg";
import './index.css'
import './App.css'

function App() {
  return (
    <>
      {/* Full-screen star background */}
      <StarsBackgroundAnimation />
      <NebulaClouds />

      {/* So app content sits above the stars */}
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="relative z-10">
        <Navbar />
        <main id="main-content">
        <section id="home" className="hero-section">
          <div className="home-container">
            <div className="hero-copy">
              <FadeInSection direction="down">
                <p className="hero-eyebrow"><span className="status-dot" /> COMPUTER SYSTEMS ENGINEERING STUDENT</p>
                <h1 className="hero-title">Kalyah<br /><span>McKesey</span></h1>
                <p className="hero-description">
                  I build thoughtful software and explore the systems behind it, transforming complex problems into useful tools and intuitive experiences.
                </p>
                <div className="hero-actions">
                  <a className="hero-primary-link" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
                  <a className="hero-secondary-link" href="/kalyah-mckesey-resume.pdf" download>
                    <Button variant="secondary">Download resume <span aria-hidden="true">↓</span></Button>
                  </a>
                </div>
                <div className="hero-focus" aria-label="Areas of interest">
                  <span>Software development</span>
                  <span>Systems engineering</span>
                  <span>Creative technology</span>
                </div>
              </FadeInSection>
            </div>

            <FadeInSection direction="down">
              <div className="hero-visual">
                <div className="hero-photo-frame">
                  <img src={profileImage} alt="Kalyah standing in front of a globe installation" />
                  <div className="hero-photo-shade" />
                  <p className="hero-photo-label"><span>01</span> / THE BUILDER</p>
                </div>
                <div className="hero-coordinate" aria-hidden="true">ENGINEER<br />IN PROGRESS</div>
                <div className="hero-orbit" aria-hidden="true" />
              </div>
            </FadeInSection>
          </div>
          <a className="hero-scroll-cue" href="#projects"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section id="projects">
          <div>
            <FadeInSection direction="down">
              <h1>My Projects</h1>
            </FadeInSection>
            <MyProjects />
          </div>
        </section>

        <section id="about-me">
          <div>
            <AboutMe />
          </div>
        </section>

        <section id="skills">
          <div>
            <FadeInSection direction="down">
              <h1>Skills</h1>
            </FadeInSection>
            <FadeInSection direction="down">
              <SkillsAnimation />
            </FadeInSection>
          </div>
        </section>

        <section id="experience">
          <div>
            <FadeInSection direction="down">
              <h1>Experience</h1>
            </FadeInSection>
            <FadeInSection direction="down">
              <ExperienceCatalog />
            </FadeInSection>
          </div>
        </section>

        <section id="contact">
          <div>
            <FadeInSection direction="down">
              <h1>Let's Connect</h1>
            </FadeInSection>
            <FadeInSection direction="down">
              <ContactMe />
            </FadeInSection>
          </div>
        </section>
        </main>
      </div>
    </>
  )
}

export default App
