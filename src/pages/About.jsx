// import React, { useEffect } from 'react';
// import profileImg from '../assets/keshav.png';

// const About = () => {
//     useEffect(() => {
//         const canvas = document.getElementById('about-particles-canvas');
//         if (!canvas) return;
//         const ctx = canvas.getContext('2d');
//         function resizeCanvas() {
//             canvas.width = canvas.offsetWidth;
//             canvas.height = canvas.offsetHeight;
//         }
//         resizeCanvas();
//         window.addEventListener('resize', resizeCanvas);

//         // Particle config
//         const particles = Array.from({ length: 32 }, () => ({
//             x: Math.random() * canvas.width,
//             y: Math.random() * canvas.height,
//             r: 16 + Math.random() * 16,
//             dx: (Math.random() - 0.5) * 0.7,
//             dy: (Math.random() - 0.5) * 0.7,
//             glow: 0.5 + Math.random() * 0.7,
//             color: [
//                 'rgba(255,179,0,0.18)',
//                 'rgba(124,58,237,0.18)',
//                 'rgba(255,255,255,0.12)'
//             ][Math.floor(Math.random() * 3)]
//         }));

//         function drawParticles() {
//             ctx.clearRect(0, 0, canvas.width, canvas.height);
//             particles.forEach(p => {
//                 ctx.save();
//                 ctx.shadowColor = p.color;
//                 ctx.shadowBlur = 32 * p.glow;
//                 ctx.beginPath();
//                 ctx.arc(p.x, p.y, p.r, 0, 2 * Math.PI);
//                 ctx.fillStyle = p.color;
//                 ctx.fill();
//                 ctx.restore();
//                 p.x += p.dx;
//                 p.y += p.dy;
//                 if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
//                 if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
//             });
//         }
//         let animId;
//         function animate() {
//             drawParticles();
//             animId = requestAnimationFrame(animate);
//         }
//         animate();
//         return () => {
//             window.removeEventListener('resize', resizeCanvas);
//             cancelAnimationFrame(animId);
//         };
//     }, []);

//     return (
//         <div className="about-page-layout">
//             <aside className="profile-sidebar">
//                 <div className="profile-card">
//                     <img src={profileImg} alt="Profile" className="profile-img-large" />
//                     <h2 className="profile-name">Kumar Keshav</h2>
//                     <div className="profile-role">Full Stack Developer</div>
//                     <div className="profile-contact">
//                         <div className="contact-item">
//                             <span className="contact-icon">📧</span>
//                             <span className="contact-label">EMAIL</span>
//                             <a href="mailto:heyitskeshav@gmail.com" className="contact-value">
//                                 heyitskeshav<br />@gmail.com
//                             </a>
//                         </div>
//                         <div className="contact-item">
//                             <span className="contact-icon">📞</span>
//                             <span className="contact-label">PHONE</span>
//                             <a href="tel:9008748998" className="contact-value">900-874-8998</a>
//                         </div>
//                         <div className="contact-item">
//                             <span className="contact-icon">🌈</span>
//                             <span className="contact-label">INSTAGRAM</span>
//                             <a href="https://www.instagram.com/traveltales0709/" target="_blank" rel="noopener noreferrer" className="contact-value">traveltales0709</a>
//                         </div>
//                         <div className="contact-item">
//                             <span className="contact-icon">📍</span>
//                             <span className="contact-label">LOCATION</span>
//                             <a href="https://www.google.com/maps/search/?api=1&query=Bangalore+560107" target="_blank" rel="noopener noreferrer" className="contact-value">Bangalore, Karnataka</a>
//                         </div>
//                     </div>
//                 </div>
//             </aside>
//             <main className="about-main-content">
//                 <section className="about-animated-bg">
//                     <canvas id="about-particles-canvas"></canvas>
//                     <div className="about-card about-card-pop">
//                         <div className="about-header">
//                             <h1>About Me</h1>
//                             <div className="about-underline" />
//                         </div>
//                         <div className="about-content-flex">
//                             <div className="about-left">
//                                 <p>
//                                     I’m a dedicated and versatile Full Stack Developer with a strong foundation in Computer Science Engineering, aspiring to build a career as a Software Developer (SDE). With hands-on experience in Web Development, Data Science, and Deep Learning projects, I enjoy solving complex problems and creating scalable, user-friendly solutions.
//                                 </p>
//                                 <p>I have worked with technologies like React, Node.js, Express.js, MySQL, PostgreSQL, and MongoDB, and I’m constantly exploring the evolving fields of AI/ML and Cybersecurity.
//                                 </p>
//                                 <p>
//                                    Beyond coding, I thrive in collaborative environments, love contributing to open-source projects, and remain curious about how emerging technologies can shape the future.
//                                 </p>
//                             </div>
//                             <div className="about-right">
//                                 <h2 className="focus-heading">Focus Areas</h2>
//                                 <ul className="focus-list">
//                                     <li>🌐 Web Development</li>
//                                     <li>🔒 Cybersecurity</li
//                                     ><li>🧠 AI / ML</li>
                                    
                                    
//                                     <li>📊 Data Science</li>
//                                 </ul>
//                             </div>
//                         </div>
//                     </div>
//                 </section>
//             </main>
//         </div>
//     );
// };

// export default About;
import React, { useEffect } from 'react';
import profileImg from '../assets/keshav.png';

const About = () => {
    useEffect(() => {
        const canvas = document.getElementById('about-particles-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        function resizeCanvas() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Particle config
        const particles = Array.from({ length: 32 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: 16 + Math.random() * 16,
            dx: (Math.random() - 0.5) * 0.7,
            dy: (Math.random() - 0.5) * 0.7,
            glow: 0.5 + Math.random() * 0.7,
            color: [
                'rgba(255,179,0,0.18)',
                'rgba(124,58,237,0.18)',
                'rgba(255,255,255,0.12)'
            ][Math.floor(Math.random() * 3)]
        }));

        function drawParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                ctx.save();
                ctx.shadowColor = p.color;
                ctx.shadowBlur = 32 * p.glow;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, 2 * Math.PI);
                ctx.fillStyle = p.color;
                ctx.fill();
                ctx.restore();
                p.x += p.dx;
                p.y += p.dy;
                if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
            });
        }
        let animId;
        function animate() {
            drawParticles();
            animId = requestAnimationFrame(animate);
        }
        animate();
        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animId);
        };
    }, []);

    return (
        <div className="about-page-layout">
            {/* ✅ Inline CSS scoped to About only */}
            <style>{`
                .about-content-flex {
                    display: flex;
                    justify-content: space-between;
                    gap: 2rem;
                }
                .about-left {
                    flex: 2;
                }
                .about-right {
                    flex: 1;
                }

                /* 📱 Mobile view fixes */
                @media (max-width: 768px) {
                    .about-content-flex {
                        flex-direction: column;
                        align-items: center;
                        padding: 0 20px; /* Increased padding for symmetry */
                    }
                    .about-left {
                        /* This rule is now redundant due to p tag change */
                    }
                    .about-left p {
                        font-size: 14px;
                        line-height: 1.5;
                        margin-bottom: 12px;
                        text-align: left; /* Aligns paragraph text to the left */
                    }
                    .about-right {
                        margin-top: 1.5rem;
                        width: 100%;
                        display: flex;
                        flex-direction: column; /* Stacks items vertically */
                        align-items: center;    /* Centers items horizontally */
                    }
                    .focus-list {
                        list-style: none;
                        padding: 0;
                        margin: 0;
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 10px;
                        font-size: 14px;
                        text-align: center;
                        width: 100%;
                        max-width: 320px;
                    }
                }
            `}</style>

            <aside className="profile-sidebar">
                <div className="profile-card">
                    <img src={profileImg} alt="Profile" className="profile-img-large" />
                    <h2 className="profile-name">Kumar Keshav</h2>
                    <div className="profile-role">Full Stack Developer</div>
                    <div className="profile-contact">
                        <div className="contact-item">
                            <span className="contact-icon">📧</span>
                            <span className="contact-label">EMAIL</span>
                            <a href="mailto:heyitskeshav@gmail.com" className="contact-value">
                                heyitskeshav<br />@gmail.com
                            </a>
                        </div>
                        <div className="contact-item">
                            <span className="contact-icon">📞</span>
                            <span className="contact-label">PHONE</span>
                            <a href="tel:9008748998" className="contact-value">900-874-8998</a>
                        </div>
                        <div className="contact-item">
                            <span className="contact-icon">📸</span>
                            <span className="contact-label">INSTAGRAM</span>
                            <a href="https://www.instagram.com/traveltales0709/" target="_blank" rel="noopener noreferrer" className="contact-value">traveltales0709</a>
                        </div>
                        <div className="contact-item">
                            <span className="contact-icon">📍</span>
                            <span className="contact-label">LOCATION</span>
                            <a href="https://www.google.com/maps/search/?api=1&query=Bangalore+560107" target="_blank" rel="noopener noreferrer" className="contact-value">Bangalore, Karnataka</a>
                        </div>
                    </div>
                </div>
            </aside>

            <main className="about-main-content">
                <section className="about-animated-bg">
                    <canvas id="about-particles-canvas"></canvas>
                    <div className="about-card about-card-pop">
                        <div className="about-header">
                            <h1>About Me</h1>
                            <div className="about-underline" />
                        </div>
                        <div className="about-content-flex">
                            <div className="about-left">
                                <p>
                                    I’m a dedicated and versatile Full Stack Developer with a strong foundation in Computer Science Engineering, aspiring to build a career as a Software Developer (SDE). With hands-on experience in Web Development, Data Science, and Deep Learning projects, I enjoy solving complex problems and creating scalable, user-friendly solutions.
                                </p>
                                <p>
                                    I have worked with technologies like React, Node.js, Express.js, MySQL, PostgreSQL, and MongoDB, and I’m constantly exploring the evolving fields of AI/ML and Cybersecurity.
                                </p>
                                <p>
                                    Beyond coding, I thrive in collaborative environments, love contributing to open-source projects, and remain curious about how emerging technologies can shape the future.
                                </p>
                            </div>
                            <div className="about-right">
                                <h2 className="focus-heading">Focus Areas</h2>
                                <ul className="focus-list">
                                    <li>🌐 Web Development</li>
                                    <li>🔒 Cybersecurity</li>
                                    <li>🧠 AI / ML</li>
                                    <li>📊 Data Science</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default About; 