import React from 'react';
import './Services.css';

const Services = () => {
    return (
        <section id="services" className="services-section">
            <div className="services-container">
                <div className="services-header">
                    <h2 className="section-title">Our Services</h2>
                    <p className="section-description">
                        Discover the powerful tools we offer to simplify your financial life.
                    </p>
                </div>

                <div className="services-grid">
                    {/* Service 1 */}
                    <div className="service-card glass-panel">
                        <div className="service-icon-wrapper">
                            <span className="service-icon">📊</span>
                        </div>
                        <h3 className="service-title">Expense Tracking</h3>
                        <p className="service-desc">
                            Auto transaction detection, smart categorization, and detailed monthly breakdowns to see exactly where your money goes.
                        </p>
                        <div className="service-mockup mockup-1">
                            <div className="mockup-bar" style={{ width: '70%', background: 'rgba(138, 43, 226, 0.8)' }}></div>
                            <div className="mockup-bar" style={{ width: '40%', background: 'rgba(0, 191, 255, 0.8)' }}></div>
                            <div className="mockup-bar" style={{ width: '85%', background: 'rgba(255, 105, 180, 0.8)' }}></div>
                        </div>
                    </div>

                    {/* Service 2 */}
                    <div className="service-card glass-panel">
                        <div className="service-icon-wrapper">
                            <span className="service-icon">🎯</span>
                        </div>
                        <h3 className="service-title">Budget Management</h3>
                        <p className="service-desc">
                            Set custom budget limits, receive real-time alerts when overspending, and track progress towards your monthly goals.
                        </p>
                        <div className="service-mockup mockup-2">
                            <div className="mockup-circle">
                                <span>85%</span>
                            </div>
                        </div>
                    </div>

                    {/* Service 3 */}
                    <div className="service-card glass-panel">
                        <div className="service-icon-wrapper">
                            <span className="service-icon">📈</span>
                        </div>
                        <h3 className="service-title">Analytics Dashboard</h3>
                        <p className="service-desc">
                            Gain deep insights into your spending patterns and savings rate with clean, interactive visual charts.
                        </p>
                        <div className="service-mockup mockup-3">
                            <svg className="mockup-line" viewBox="0 0 100 40" preserveAspectRatio="none">
                                <path d="M0 30 Q 20 10, 40 25 T 80 15 T 100 5" fill="none" stroke="url(#blueGradient)" strokeWidth="3" />
                                <defs>
                                    <linearGradient id="blueGradient" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stopColor="#8A2BE2" />
                                        <stop offset="100%" stopColor="#00BFFF" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                    </div>

                    {/* Service 4 */}
                    <div className="service-card glass-panel">
                        <div className="service-icon-wrapper">
                            <span className="service-icon">📄</span>
                        </div>
                        <h3 className="service-title">Financial Reports</h3>
                        <p className="service-desc">
                            Generate easily downloadable monthly summaries and export tax-ready data with a single click.
                        </p>
                        <div className="service-mockup mockup-4">
                            <div className="mockup-doc"></div>
                            <div className="mockup-doc-shadow"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
