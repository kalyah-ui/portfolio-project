import { useState, useEffect, useRef } from 'react';
import './Navbar.css'
import githubIcon from '../../assets/github.svg';
import linkedinIcon from '../../assets/logo-linkedin.svg';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLUListElement | null>(null);
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);

  const toggleMenu = () => setIsOpen(prev => !prev);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        hamburgerRef.current &&
        !hamburgerRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <div className="navbar-socials">
          <a className="navbar-social-link" href="https://github.com/kalyah-ui" target="_blank" rel="noreferrer" aria-label="Open GitHub profile in a new tab">
            <img src={githubIcon} alt="" />
          </a>
          <a className="navbar-social-link" href="https://www.linkedin.com/in/kalyah-mckesey-33a30b330/" target="_blank" rel="noreferrer" aria-label="Open LinkedIn profile in a new tab">
            <img src={linkedinIcon} alt="" />
          </a>
        </div>

        <ul className="navbar-menu">
          <li><a href="#home">Home</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#about-me">About Me</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button 
          className="navbar-hamburger" 
          onClick={toggleMenu} 
          ref={hamburgerRef}
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navbar-mobile-menu ${isOpen ? 'active' : ''}`} ref={menuRef}>
          <li><a href="#home" onClick={closeMenu}>Home</a></li>
          <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
          <li><a href="#about-me" onClick={closeMenu}>About Me</a></li>
          <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
          <li><a href="#experience" onClick={closeMenu}>Experience</a></li>
          <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;