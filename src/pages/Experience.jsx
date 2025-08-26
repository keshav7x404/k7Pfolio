
import React from 'react';

const educationData = [
    {
        year:'2022 – 2026',
        title: ' Visvesvaraya Technological University (VTU)',
        desc: 'Bachelor of Technology in Computer Science and Engineering '
    },
    {
        year: '2020 - 2022',
        title: '   Jawahar  Vidya  Mandir , Shyamali , Ranchi',
        desc: '  Senior Secondary Education ( 12 th Grade )'
    },
    {
        year: '2020',
        title: '   Jawahar  Vidya  Mandir , Shyamali , Ranchi',
        desc: 'Secondary Education ( 10 th Grade )'
    }
];

const experienceData = [
    {
        year: 'Dec 2024 – Feb 2025(Internship)',
        title: 'Acumensa Technologies Pvt Ltd , Bangalore ',
        desc: 'Led the end-to-end frontend development of a new CMS MVP within 6 weeks by designing and building the core UI/UX, implemented advanced search and multi-filtering for the HRMS to improve reporting efficiency by enabling queries across 5 new parameters, and collaborated in a 4-member agile team with Backend and QA to define, develop, and deploy 3 major application features across five 2-week sprints, ensuring timely delivery and seamless integration.',
        certLink: 'https://drive.google.com/file/d/1I-AcSqbp1KhLmthFGH3lOC96XK2MIFxV/view'
    },
    {
        year: 'Nov 2023 – Dec 2023(Workshop)',
        title: 'IBM SkillsBuild & Edunet Foundation ',
        desc: 'Successfully completed an intensive 8-week program featuring 20+ hands-on labs and 3 capstone projects in Artificial Intelligence, Cloud Computing, and Data Analytics, applying technologies like Python, SQL, IBM Cloud, and Docker to solve real-world challenges.',
              
        certLink: 'https://drive.google.com/file/d/1NivWcxXFC1rNAELkdlom-RyGM5MPg2Dz/view'
    },
    // {
    //     year: '2017 - 2018',
    //     title: 'Web Developer - Company',
    //     desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Lorem ipsum soluta vero iusto. Explicabo quo aut delectus modi totam possimus.',
    //     certLink: '#'
    // }
];

const Experience = () => {
    return (
        <div className="journey-section">
            <h2 className="journey-title">My <span>Journey</span></h2>
            <div className="journey-grid">
                <div className="journey-column">
                    <h3 className="journey-heading">Education</h3>
                    {educationData.map((item, idx) => (
                        <div className="journey-card" key={idx}>
                            <div className="journey-dot" />
                            <div className="journey-content">
                                <div className="journey-year">{item.year}</div>
                                <div className="journey-title-card">{item.title}</div>
                                <div className="journey-desc">{item.desc}</div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="journey-column">
                    <h3 className="journey-heading">Experience</h3>
                    {experienceData.map((item, idx) => (
                        <div className="journey-card" key={idx}>
                            <div className="journey-dot" />
                            <div className="journey-content">
                                <div className="journey-year">{item.year}</div>
                                <div className="journey-title-card">{item.title}</div>
                                <div className="journey-desc">{item.desc}</div>
                                <a href={item.certLink} className="journey-cert-link" target="_blank" rel="noopener noreferrer">View Certificate</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Experience;
