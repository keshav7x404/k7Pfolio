import React from 'react';

const certifications = [
    {
        title: 'Fullstack Web Development - Angela Yu',
        type: 'blue',
        link: 'https://drive.google.com/file/d/1SxB0jWVAb6-3mzfPkHCN2x4TA0vI0kYM/view?usp=sharing',
    },
    {
        title: 'Deep Dive in C++ - Abdul Bari',
        type: 'green',
        link: 'https://drive.google.com/file/d/1URn9SG8KFDnwPlpn4_18rtZryC14Jgar/view?usp=drive_link',
    },
    {
        title: 'IBM-Getting Started with Enterprice Data Science',
        type: 'blue',
        link: 'https://drive.google.com/file/d/1TKtuyKFbPtkmvHtFp2EQMzj_T-Ouzm1a/view?usp=drive_link',
    },
    {
        title: 'IBM-Getting Started with Enterprice Grade AI',
        type: 'green',
        link: 'https://drive.google.com/file/d/1GMPe0VHr-BxKGjDN-WSqr2x51Sh_K_UR/view?usp=drive_link',
    },
     {
        title: 'IBM-Getting Started with Threat Intelligence',
        type: 'green',
        link: 'https://drive.google.com/file/d/1kSpphvpAEHirVFnMRNChnVB_0Iq8BQ9B/view?usp=sharing',
    },
    {
        title: 'Introduction to Cybersecurity Fundamentals',
        type: 'blue',
        link: 'https://drive.google.com/file/d/1OfFJbbtW1XoDp-_p3DGBSwycCXBqyILW/view?usp=sharing',
    },
    {
        title: 'Kali Linux Basics',
        type: 'blue',
        link: 'https://drive.google.com/file/d/15B88V_hQdLxd4_37VkMsqFenYkNUJIKf/view?usp=sharing',
    },
    {
        title: 'Introduction to Networking',
        type: 'blue',
        link: 'https://drive.google.com/file/d/1Nu6sppOkbc_x-ZNJfFcelI7R656_qTty/view?usp=drive_link',
    },
    {
        title: 'IBM-Journey to Cloud:Envisioning your Solution',
        type: 'blue',
        link: 'https://drive.google.com/file/d/1Jv5RB8CgYzqaMAmGwqrED2fSsPtPLv9e/view?usp=sharing',
    },
   
    {
        title: 'CISCO-Introduction to Cybersecurity',
        type: 'blue',
        link: 'https://drive.google.com/file/d/1Nu6sppOkbc_x-ZNJfFcelI7R656_qTty/view?usp=sharing',
    },
];

const ribbonIcons = {
    blue: 'https://img.icons8.com/color/48/000000/prize.png',
    green: 'https://img.icons8.com/color/48/000000/prize--v2.png',
};

const Certifications = () => {
    return (
        <div className="certifications-section">
            <h2 className="certifications-title-gradient">
                <span className="blue-gradient">Certifications</span>
            </h2>
            <div className="certifications-grid">
                {certifications.map((cert, idx) => (
                    <div className={`cert-card cert-card-${cert.type}`} key={idx}>
                        <div className="cert-header">CERTIFICATE</div>
                        <div className="cert-title">{cert.title}</div>
                        <img src={ribbonIcons[cert.type]} alt="ribbon" className="cert-ribbon" />
                        {cert.link && (
                            <a href={cert.link} className="cert-link" target="_blank" rel="noopener noreferrer">View Credential</a>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Certifications;
