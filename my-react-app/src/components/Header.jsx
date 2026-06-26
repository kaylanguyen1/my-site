import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom'
import '../App.css'
import { TbMenu } from "react-icons/tb";
import { IoCloseOutline } from "react-icons/io5";
import { LiaArrowRightSolid } from "react-icons/lia";
import { FaSplotch } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";

function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [workHov, setWorkHov] = useState(false);
    const [workAnim, setWorkAnim] = useState(false);
    const [aboutHov, setAboutHov] = useState(false);
    const [aboutAnim, setAboutAnim] = useState(false);
    const [resumeHov, setResumeHov] = useState(false);
    const [resumeAnim, setResumeAnim] = useState(false);
    const [homeHov, setHomeHov] = useState(false);
    const [homeAnim, setHomeAnim] = useState(false);

    const toggleMenu = () => {
        setIsOpen(prev => !prev);
    };

    return (
        <div className="home-header">
            {/* Desktop/wide screen nav bar */}
            <div className="home-tab-container">
                <div 
                    className="home-tab-wrapper" 
                    onMouseEnter={() => {
                        setHomeAnim(true);
                        setHomeHov(true);
                    }}
                    onMouseLeave={() => {
                        setHomeHov(false);
                        setHomeAnim(false);
                    }}
                >
                    <Link to="/" className="home-tab">Kayla</Link>
                    <div 
                        className={`home-grow-icon icon-home
                            ${homeHov ? 'visible' : ''}
                            ${homeAnim ? 'animate' : ''}
                            `}
                        onAnimationEnd={() => setHomeAnim(false)}
                    >
                        <FaStar />
                    </div>
                </div>
            </div>

            <div className="home-tab-container">
                <div 
                    className="tab-wrapper"
                    onMouseEnter={() => {
                        setWorkAnim(true);
                        setWorkHov(true);
                    }}
                    onMouseLeave={() => {
                        setWorkHov(false);
                        setWorkAnim(false);
                    }}
                >
                    <Link to="/work" className="other-tab">Work</Link>
                    <div 
                        className={`grow-icon icon-work
                            ${workHov ? 'visible' : ''}
                            ${workAnim ? 'animate' : ''}
                            `}
                        onAnimationEnd={() => setWorkAnim(false)}
                    >
                        <FaStar />
                    </div>
                </div>
    
                <div 
                    className="tab-wrapper"
                    onMouseEnter={() => {
                        setAboutAnim(true);
                        setAboutHov(true);
                    }}
                    onMouseLeave={() => {
                        setAboutHov(false);
                        setAboutAnim(false);
                    }}
                >
                    <Link to="/about" className="other-tab">About</Link>
                    <div 
                        className={`grow-icon icon-about
                            ${aboutHov ? 'visible' : ''}
                            ${aboutAnim ? 'animate' : ''}
                            `}
                        onAnimationEnd={() => setAboutAnim(false)}
                    >
                        <FaStar />
                    </div>
                </div>

                <div 
                    className="tab-wrapper"
                    onMouseEnter={() => {
                        setResumeAnim(true);
                        setResumeHov(true);
                    }}
                    onMouseLeave={() => {
                        setResumeHov(false);
                        setResumeAnim(false);
                    }}
                >
                    <Link to="/resume" className="other-tab">Resume</Link>
                    <div 
                        className={`grow-icon icon-resume
                            ${resumeHov ? 'visible' : ''}
                            ${resumeAnim ? 'animate' : ''}
                            `}
                        onAnimationEnd={() => setResumeAnim(false)}
                    >
                        <FaStar />
                    </div>
                </div>
    
            </div>

            {/* When screen <700px, display menu toggle instead of other tabs */}
            <button onClick={toggleMenu} aria-haspopup="true" aria-expanded={isOpen} className="menu-toggle" aria-label="Toggle navigation">
                {/* Menu toggle icon */}
                <TbMenu />

                {/* Dropdown menu opened when menu toggle clicked */}
                <div className={`dropdown-menu ${isOpen ? 'open' : ''}`}>

                    {/* Close button in dropdown menu */}
                    <div className="dropdown-item">
                        <div className="dropdown-close">
                            <IoCloseOutline />
                        </div>
                    </div>
                    {/* Other tabs in dropdown menu */}
                    <Link to="/work" className="dropdown-item">
                        <div className="dropdown-left">
                            Work
                        </div>
                        <div className="dropdown-right">
                            <LiaArrowRightSolid />
                        </div>
                    </Link>
                    <Link to="/about" className="dropdown-item">
                        <div className="dropdown-left">
                            About
                        </div>
                        <div className="dropdown-right">
                            <LiaArrowRightSolid />
                        </div>
                    </Link>
                    <Link to="/resume" className="dropdown-item">
                        <div className="dropdown-left">
                            Resume
                        </div>
                        <div className="dropdown-right">
                            <LiaArrowRightSolid />
                        </div>
                    </Link>

                </div>

            </button>

        </div>
    )
}

export default Header