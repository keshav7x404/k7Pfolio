import React from 'react';

const skillGroups = [
    {
        title: 'Frontend',
        skills: [
            { name: 'React.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
            { name: 'Redux', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg' },
            { name: 'HTML5', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
            { name: 'CSS3', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
            { name: 'jQuery', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg' },
            { name: 'Responsive Design', img: 'https://img.icons8.com/color/96/monitor--v2.png' },
        ]
    },
    {
        title: 'Backend',
        skills: [
            { name: 'Node.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
            { name: 'Express.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
            { name: 'REST APIs', img: 'https://img.icons8.com/color/96/api-settings.png' },
            { name: 'Firebase', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
            { name: 'MongoDB', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
            { name: 'SQL', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
        ]
    },
    {
        title: 'Cloud / DevOps',
        skills: [
            { name: 'Google Cloud Platform (GCP)', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg' },
            { name: 'AWS', img: 'https://img.icons8.com/color/96/artificial-intelligence.png' },
            { name: 'Docker', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
            { name: 'Jenkins', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg' },
        ]
    },
    {
        title: 'Tools',
        skills: [
            { name: 'Git', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
            { name: 'GitHub', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
            { name: 'VS Code', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
            { name: 'Eclipse', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/eclipse/eclipse-original.svg' },
        ]
    },
    {
        title: 'Operating Systems',
        skills: [
            { name: 'Windows', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg' },
            { name: 'Linux (Ubuntu)', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ubuntu/ubuntu-plain.svg' },
            { name: 'Linux (Debian)', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/debian/debian-original.svg' },
        ]
    },
    {
        title: 'Additional',
        skills: [
            { name: 'Data Science', img: 'https://img.icons8.com/color/96/artificial-intelligence.png' },
            { name: 'Cybersecurity', img: 'https://img.icons8.com/color/96/security-checked.png' },
            { name: 'Threat Intelligence', img: 'https://img.icons8.com/color/96/monitor--v2.png' },
            { name: 'Machine Learning', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
            { name: 'Deep Learning', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
        ]
    }
];

const Skills = () => {
    return (
        <div className="skills-section">
            <h2 className="skills-title-gradient skills-title-large">
                <span className="blue-gradient">Skills</span>
            </h2>
            <div className="skills-groups">
                {skillGroups.map((group, idx) => (
                    <div className="skills-group" key={idx}>
                        <h3 className="skills-group-title">{group.title}</h3>
                        <div className="skills-grid">
                            {group.skills.map((skill, i) => (
                                <div className="skill-card" key={i}>
                                    <img src={skill.img} alt={skill.name} className="skill-icon" />
                                    <span className="skill-label">{skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Skills;
