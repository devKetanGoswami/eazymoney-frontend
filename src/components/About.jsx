import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="about-container">
                <div className="about-header">
                    <h2 className="section-title">About EazyMoney</h2>
                    <p className="mission-statement">
                        “EazyMoney helps people simplify personal finance through intuitive design and smart automation.”
                    </p>
                </div>

                <div className="about-grid">
                    <div className="story-card glass-panel">
                        <h3 className="card-title">Our Story</h3>
                        <p className="card-text">
                            Personal finance tools have historically been clinical, dense, and uninspiring. We built EazyMoney because we saw users losing motivation when faced with overwhelming spreadsheets and disconnected accounts.
                        </p>
                        <p className="card-text">
                            Our vision is to transform wealth management into an immersive, engaging experience that empowers individuals to take control of their financial future with confidence and clarity.
                        </p>
                    </div>

                    <div className="values-card glass-panel">
                        <h3 className="card-title">Core Values</h3>
                        <ul className="values-list">
                            <li>
                                <span className="value-icon">💎</span>
                                <div className="value-content">
                                    <h4>Transparency</h4>
                                    <p>Clear data, no hidden fees.</p>
                                </div>
                            </li>
                            <li>
                                <span className="value-icon">🔒</span>
                                <div className="value-content">
                                    <h4>Security First</h4>
                                    <p>Bank-level encryption standard.</p>
                                </div>
                            </li>
                            <li>
                                <span className="value-icon">✨</span>
                                <div className="value-content">
                                    <h4>User-Centered Design</h4>
                                    <p>Built for humans, not accountants.</p>
                                </div>
                            </li>
                            <li>
                                <span className="value-icon">🚀</span>
                                <div className="value-content">
                                    <h4>Financial Empowerment</h4>
                                    <p>Tools to grow your wealth.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="team-section">
                    <h3 className="section-subtitle">Meet the Team</h3>
                    <div className="team-grid">
                        <div className="team-member glass-panel">
                            <div className="member-avatar placeholder-1"></div>
                            <h4 className="member-name">Alex Rivera</h4>
                            <p className="member-role">Founder & CEO</p>
                        </div>
                        <div className="team-member glass-panel">
                            <div className="member-avatar placeholder-2"></div>
                            <h4 className="member-name">Jordan Lee</h4>
                            <p className="member-role">Lead Designer</p>
                        </div>
                        <div className="team-member glass-panel">
                            <div className="member-avatar placeholder-3"></div>
                            <h4 className="member-name">Sam Taylor</h4>
                            <p className="member-role">Lead Developer</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
