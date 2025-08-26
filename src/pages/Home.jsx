import React from 'react';
import profileImg from '../assets/keshav.png'; // Ensure you have a profile image in the assets folder
import resume from '../assets/resume.pdf'; // Ensure you have a resume PDF in the assets folder
// Minimal, modern, responsive Home page matching About page style
const Home = () => {
    return (
        <div className="home-hero-modern">
            <div className="home-hero-left">
                <div className="home-hero-intro">Hi I am</div>
                <div className="home-hero-name">Kumar Keshav</div>
                <div className="home-hero-role">Full Stack Developer</div>
                <div className="home-hero-quote-box">
                    <span className="home-hero-quote">"I don't just train models — I train them to matter."</span>
                </div>
                <div className="home-hero-socials">
                    <a href="https://github.com/keshav7x404" target="_blank" rel="noopener noreferrer" title="GitHub">
                        <span className="social-icon"><svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.762-1.605-2.665-.305-5.466-1.334-5.466-5.93 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.873.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.804 5.624-5.475 5.921.43.371.823 1.102.823 2.222v3.293c0 .322.218.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg></span>
                    </a>
                    <a href="https://www.linkedin.com/in/kumar-keshav-7x/" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                        <span className="social-icon"><svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.268h-3v-5.604c0-1.337-.026-3.063-1.868-3.063-1.868 0-2.156 1.459-2.156 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.379-1.563 2.838-1.563 3.036 0 3.6 2.001 3.6 4.601v5.595z" /></svg></span>
                    </a>
                    <a href="mailto:heyitskeshav@gmail.com" title="Gmail">
                        <span className="social-icon"><svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 13.065l-11.99-8.065v16h23.98v-16zm11.99-9.065h-23.98l11.99 8.065zm-11.99 10.065l-11.99-8.065v16h23.98v-16z" /></svg></span>
                    </a>
                    <a href="https://leetcode.com/u/keshav7x_/" target="_blank" rel="noopener noreferrer" title="LeetCode">
                        <span className="social-icon"><svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M16.546 3.071c.481.278.646.898.368 1.379L9.494 15.61c-.279.481-.899.646-1.38.368a1 1 0 01-.368-1.379l7.42-11.16a1 1 0 011.38-.368zm1.4 5.695c.494.248.693.849.445 1.343l-3.207 6.393a1 1 0 01-1.342.445c-.494-.248-.694-.849-.446-1.343l3.207-6.392a1 1 0 011.343-.446zM12 0C5.373 0 0 5.373 0 12c0 6.628 5.373 12 12 12 6.628 0 12-5.372 12-12 0-6.627-5.372-12-12-12z"/></svg> </span>
</a>
                </div>
                <div className="home-hero-actions">
                    <a
                        href="mailto:heyitskeshav@gmail.com?subject=Hire%20Request&body=Hey%20there,%20Kumar%20Keshav.%20I%20am%20interested%20in%20talking%20to%20you.%20Can%20we%20please%20connect?"
                        className="home-hire-btn"
                    >
                        Connect
                    </a>
                    <a href={resume} download className="home-download-btn">Download CV</a>
                </div>
            </div>
            <div className="home-hero-right">
                <div className="home-profile-img-bg">
                    <img src={profileImg} alt="Profile" className="home-profile-img" />
                </div>
            </div>
        </div>
    );
};

export default Home;
