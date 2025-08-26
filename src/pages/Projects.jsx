
import React, { useState } from 'react';
import styles from './Projects.module.css';

const FILTERS = [
    'Featured',
    'Full-stack',
    'Frontend',
    'Python',
];

const PROJECTS = [
    {
        title: 'MOVIX: Movie Recommendation Platform',
        desc: 'This project is built with React for crafting dynamic user interfaces, Redux for efficient state management, and SCSS for modern, responsive styling. It integrates Axios to seamlessly fetch data from the TMDB API and uses React Router to enable smooth navigation and routing within the application.',
        tech: ['React', 'Node.js', 'TMDB API', 'CSS','Vercel', 'Axios', 'SCSS','Redux'],
        code: 'https://github.com/keshav7x404/MOVIX',
        demo: 'https://movix-eta.vercel.app/',
        featured: true,
        tags: ['Featured', 'Full-stack'],
    },
    {
        title: 'K7_Chat App',
        desc: 'Built K-7 Chat App – Real-Time Christmas Edition , a festive MERN + Socket.io platform for instant holiday conversations. Features secure JWT login, real-time messaging, user presence, and smooth state management.Fully deployed with a seasonal UI to spread joy and keep chats flowing!.',
        tech: ['Node.js', 'Express', 'Socket.io','React', 'TailwindCSS', 'DaisyUI', 'Zustand','JWT','MongoDB','Render'],
        code: 'https://github.com/keshav7x404/Chat_App',
        demo: 'https://k-7-chat-app.onrender.com/',
        featured: true,
        tags: ['Featured', 'Full-stack'],
    },
   
    {
        title: 'React Group Chat App',
        desc: 'I developed a real-time chat application using React and Firebase, featuring Google Authentication for secure login, Firebase Realtime Database for instant messaging, and an auto-scrolling chat window for a smooth user experience. The app is fully responsive, ensuring seamless interactions across devices.',
        tech: ['React.js', 'Socket.io', 'Node.js','Firebase', 'Google-Auth','Firebase Realtime Database'],
        code: 'https://github.com/example/collab-app',
        demo: 'https://react-chat-app-522eb.web.app/',
        featured: false,
        tags: ['Full-stack'],
    },
    {
        title: 'AI Assistant – J.A.R.V.I.S. (Phase :- 1) ',
        desc: 'After weeks of coding and debugging, I built J.A.R.V.I.S., a Python-powered virtual assistant that feels like a personal AI companion. It handles automation, battery monitoring, voice recognition, app launching, music playback, live data fetching, web navigation, connectivity checks, and natural speech interaction.What makes it special is its automation brain, which coordinates tasks and enables seamless, conversational interaction — making it more than just a program, but a responsive companion.',
       tech: ['Python', 'SpeechRecognition', 'pyttsx3', 'psutil','pywhatkit', 'requests', 'BeautifulSoup'],
 code: 'https://github.com/keshav7x404/J.A.R.V.I.S',
        demo: 'https://www.linkedin.com/posts/kumar-keshav-7x_python-ai-jarvis-activity-7364513867990794242-LpWs?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFTyhNQBVhdc7XgNe5tDPOBPPYiHPn5BH7s',
        featured: true,
        tags: ['Python'],
    },
     {
        title: 'Cricket T20 Score Predictor',
        desc: 'This project estimates real-time T20 scores using live inputs like runs, overs, and wickets. It leverages Flask as the backend with a machine learning model built using scikit-learn and Pandas for predictive analytics. A responsive web interface with light/dark mode toggle showcases full-stack development skills, supported by a clean architecture, modular ML pipeline, and reproducible setup, with the code hosted on GitHub for learning and contributions.',
        tech: ['Python','Flask','scikit-learn', 'Pandas','HTML','CSS', 'JavaScript','pipeline (pipe.pkl)'],
        code: 'https://github.com/keshav7x404/Cricket_Score_Predictor',
        demo: 'https://www.linkedin.com/posts/kumar-keshav-7x_machinelearning-datascience-sportsanalytics-activity-7365131853214785536-4qBe?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFTyhNQBVhdc7XgNe5tDPOBPPYiHPn5BH7s',
        featured: false,
        tags: ['Python','Featured'],
    },
   
    {
        title: 'Pexelicons: Free Icon Library',
        desc: 'Pexelicons is a website that offers custom folder icons for Windows, allowing users to personalize their PC by changing the default folder icons to match their style preferences.        Features:-🎨 Custom Icons,🚀 Easy to Use,💻 Compatibility',
        tech: ['HTML', 'CSS', 'JavaScript'],

        code: 'https://github.com/keshav7x404/Pexelicons',
        demo: 'https://keshav7x404.github.io/Pexelicons/',
        featured: false,
        tags: ['Frontend'],
    },
     {
        title: 'Portfolio Website',
        desc: 'Minimal, responsive portfolio site for developers and designers.',
        tech: ['React', 'Vite', 'CSS'],
        code: 'https://github.com/example/portfolio',
        demo: 'https://portfolio-demo.com',
        featured: false,
        tags: ['Full-stack'],
    },
    {
        title: 'Film-Flix',
        desc: 'Reusable UI components for fast development.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        code: 'https://github.com/keshav7x404/Film-Flix',
        demo: 'https://keshav7x404.github.io/Film-Flix/',
        featured: false,
        tags: ['Frontend'],
    },
    {
        title: 'Speech-to-Text(For J.A.R.V.I.S)',
        desc: 'Robust backend for e-commerce apps with RESTful APIs.',
        tech: ['Python','HTML', 'CSS', 'JavaScript'],
        code: 'https://github.com/keshav7x404/S_to_S_by_ksv7x',
        demo: 'https://keshav7x404.github.io/S_to_S_by_ksv7x/',
        featured: false,
        tags: ['Python'],
    },
];

function getFilteredProjects(active) {
    if (active === 'Featured') return PROJECTS.filter(p => p.featured);
    return PROJECTS.filter(p => p.tags.includes(active));
}

const Projects = () => {
    const [activeFilter, setActiveFilter] = useState('Featured');
    const filteredProjects = activeFilter ? getFilteredProjects(activeFilter) : PROJECTS;

    return (
        <section className={styles['projects-section']}>
            <div className={styles['section-title']}>Featured Projects</div>
            <div className={styles['filters-row']}>
                {FILTERS.map(f => (
                    <button
                        key={f}
                        className={
                            styles['filter-btn'] + (activeFilter === f ? ' ' + styles['active'] : '')
                        }
                        onClick={() => setActiveFilter(f)}
                        aria-pressed={activeFilter === f}
                    >
                        {f}
                    </button>
                ))}
            </div>
            <div className={styles['projects-grid']}>
                {filteredProjects.map((proj, idx) => (
                    <div className={styles['project-card']} key={proj.title + idx}>
                        {proj.featured && (
                            <span className={styles['featured-badge']}>Featured</span>
                        )}
                        <div className={styles['project-title']}>{proj.title}</div>
                        <div className={styles['project-desc']}>{proj.desc}</div>
                        <div className={styles['tech-tags']}>
                            {proj.tech.map(t => (
                                <span className={styles['tech-tag']} key={t}>{t}</span>
                            ))}
                        </div>
                        <div className={styles['card-actions']}>
                            <a
                                href={proj.code}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles['action-btn'] + ' ' + styles['code']}
                                title="View Code"
                            >
                                <span role="img" aria-label="Code">💻</span> Code
                            </a>
                            <a
                                href={proj.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles['action-btn'] + ' ' + styles['demo']}
                                title="View Demo"
                            >
                                <span role="img" aria-label="Demo">🔗</span> Demo
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
