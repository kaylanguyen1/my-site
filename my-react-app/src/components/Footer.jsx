import { useState } from 'react';
import { FaStar } from "react-icons/fa";

function Footer() {
    return (
        <div className="footer">
            <div className="footer-text-left">
                <div className="footer-text">
                    ©2026
                </div>
            </div>
            
            <div className="footer-icon">
                <FaStar />
            </div>
            
            <div className="footer-text-container">
                <div className="footer-text">
                    <a
                        href="https://www.linkedin.com/in/kaylaanguyen09/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        LinkedIn
                    </a>
                </div>
                    
                <div className="footer-text">
                    <a
                        href="https://github.com/kaylanguyen1"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Footer