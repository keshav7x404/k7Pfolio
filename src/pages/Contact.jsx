import React from 'react';

const contactInfo = [
    {
        icon: 'https://img.icons8.com/ios-filled/50/ffffff/new-post.png',
        text: 'heyitskeshav@gmail.com',
        link: 'mailto:heyitskeshav@gmail.com',
    },
    {
        icon: 'https://img.icons8.com/ios-filled/50/ffffff/phone.png',
        text: '+919008748998',
        link: 'tel:+919008748998',
    },
    {
        icon: 'https://img.icons8.com/ios-filled/50/ffffff/marker.png',
        text: 'Banglore, Karnataka',
        link: 'https://www.google.com/maps/search/?api=1&query=560107+Karnataka',
    },
];

const socialLinks = [
    { icon: 'https://img.icons8.com/ios-filled/50/ffffff/github.png', url: 'https://github.com/keshav7x404' },
    { icon: 'https://img.icons8.com/ios-filled/50/ffffff/linkedin.png', url: 'https://www.linkedin.com/in/kumar-keshav-7x/' },

];

const Contact = () => {
    // Email sending handler
    const handleSubmit = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const message = e.target.message.value;
        const mailto = `mailto:chaturvedianubhav520@gmail.com?subject=Contact from ${encodeURIComponent(name)} (${encodeURIComponent(email)})&body=${encodeURIComponent(message)}`;
        window.location.href = mailto;
    };

    return (
        <div className="contact-section">
            <div className="contact-heading-center">
                <h2>Contact Me</h2>
            </div>
            <div className="contact-main-grid">
                <form className="contact-form" onSubmit={handleSubmit}>
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" placeholder="Your name" required />
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="email@example.com" required />
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" placeholder="Enter Message" rows={4} required />
                    <button type="submit" className="contact-submit">Submit Form</button>
                </form>
                <div className="contact-info-block">
                    {contactInfo.map((item, idx) => (
                        <div className="contact-info-row" key={idx}>
                            <img src={item.icon} alt="icon" className="contact-info-icon" />
                            <a
                                href={item.link}
                                className="contact-info-text"
                                target={item.link.startsWith('http') ? '_blank' : undefined}
                                rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                            >
                                {item.text}
                            </a>
                        </div>
                    ))}
                    <div className="contact-social-row">
                        {socialLinks.map((item, idx) => (
                            <a href={item.url} key={idx} className="contact-social-icon" target="_blank" rel="noopener noreferrer">
                                <img src={item.icon} alt="social" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
