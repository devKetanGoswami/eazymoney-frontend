import React from 'react';
import './Solutions.css';

const Solutions = () => {
    return (
        <section id="solutions" className="solutions-section">
            <div className="solutions-container">
                <div className="solutions-header">
                    <h2 className="section-title">Solutions for Everyone</h2>
                    <p className="section-description">
                        Whether you are studying, working, or managing a household, EazyMoney adapts to your specific financial needs.
                    </p>
                </div>

                <div className="solutions-grid">
                    {/* Persona 1: Students */}
                    <div className="solution-card glass-panel">
                        <div className="persona-header">
                            <span className="persona-emoji">👨‍🎓</span>
                            <h3 className="persona-title">For Students</h3>
                        </div>
                        <ul className="persona-benefits">
                            <li>Track daily allowances</li>
                            <li>Save smarter for tuition or travel</li>
                            <li>Avoid overspending on weekends</li>
                        </ul>
                        <button className="solution-btn btn-text">Learn More →</button>
                    </div>

                    {/* Persona 2: Professionals */}
                    <div className="solution-card glass-panel">
                        <div className="persona-header">
                            <span className="persona-emoji">👨‍💼</span>
                            <h3 className="persona-title">For Professionals</h3>
                        </div>
                        <ul className="persona-benefits">
                            <li>Salary and bonus tracking</li>
                            <li>Automated expense reports</li>
                            <li>Tax-ready annual summaries</li>
                        </ul>
                        <button className="solution-btn btn-text">Learn More →</button>
                    </div>

                    {/* Persona 3: Families */}
                    <div className="solution-card glass-panel">
                        <div className="persona-header">
                            <span className="persona-emoji">👨‍👩‍👧</span>
                            <h3 className="persona-title">For Families</h3>
                        </div>
                        <ul className="persona-benefits">
                            <li>Shared household budgets</li>
                            <li>Joint expense control</li>
                            <li>Long-term savings planning</li>
                        </ul>
                        <button className="solution-btn btn-text">Learn More →</button>
                    </div>

                    {/* Persona 4: Freelancers */}
                    <div className="solution-card glass-panel">
                        <div className="persona-header">
                            <span className="persona-emoji">🧑‍💻</span>
                            <h3 className="persona-title">For Freelancers</h3>
                        </div>
                        <ul className="persona-benefits">
                            <li>Income variability tracking</li>
                            <li>Client payment logging</li>
                            <li>Expense deduction management</li>
                        </ul>
                        <button className="solution-btn btn-text">Learn More →</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Solutions;
