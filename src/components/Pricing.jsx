import React, { useState } from 'react';
import './Pricing.css';

const Pricing = () => {
    const [isYearly, setIsYearly] = useState(false);

    return (
        <section id="pricing" className="pricing-section">
            <div className="pricing-container">
                <div className="pricing-header">
                    <h2 className="section-title">Simple, Transparent Pricing</h2>
                    <p className="section-description">
                        Choose the plan that fits your financial goals. No hidden fees.
                    </p>

                    <div className="billing-toggle">
                        <span className={`toggle-label ${!isYearly ? 'active' : ''}`}>Monthly</span>
                        <div
                            className={`toggle-switch ${isYearly ? 'active' : ''}`}
                            onClick={() => setIsYearly(!isYearly)}
                        >
                            <div className="toggle-slider"></div>
                        </div>
                        <span className={`toggle-label ${isYearly ? 'active' : ''}`}>
                            Yearly <span className="save-badge">Save 20%</span>
                        </span>
                    </div>
                </div>

                <div className="pricing-grid">
                    {/* Free Plan */}
                    <div className="pricing-card glass-panel">
                        <h3 className="plan-name">Free Plan</h3>
                        <div className="plan-price">
                            <span className="currency">₹</span>
                            <span className="amount">0</span>
                            <span className="period">/month</span>
                        </div>
                        <p className="plan-desc">Perfect for getting started with personal tracking.</p>

                        <ul className="plan-features">
                            <li><span className="check">✓</span> Basic tracking</li>
                            <li><span className="check">✓</span> Limited categories</li>
                            <li><span className="check">✓</span> 1 account connection</li>
                            <li><span className="cross">✕</span> Priority support</li>
                        </ul>

                        <button className="plan-btn btn-outline">Start Free</button>
                    </div>

                    {/* Pro Plan */}
                    <div className="pricing-card glass-panel popular-plan">
                        <div className="popular-badge">Most Popular</div>
                        <h3 className="plan-name">Pro Plan</h3>
                        <div className="plan-price">
                            <span className="currency">₹</span>
                            <span className="amount">{isYearly ? '239' : '299'}</span>
                            <span className="period">/month</span>
                        </div>
                        <p className="plan-desc">For serious wealth builders wanting full control.</p>

                        <ul className="plan-features">
                            <li><span className="check">✓</span> Unlimited accounts</li>
                            <li><span className="check">✓</span> Smart analytics</li>
                            <li><span className="check">✓</span> Budget alerts</li>
                            <li><span className="check">✓</span> Priority support</li>
                        </ul>

                        <button className="plan-btn btn-primary">Get Pro Now</button>
                    </div>

                    {/* Premium Plan */}
                    <div className="pricing-card glass-panel">
                        <h3 className="plan-name">Premium Plan</h3>
                        <div className="plan-price">
                            <span className="currency">₹</span>
                            <span className="amount">{isYearly ? '479' : '599'}</span>
                            <span className="period">/month</span>
                        </div>
                        <p className="plan-desc">Advanced features for comprehensive portfolio management.</p>

                        <ul className="plan-features">
                            <li><span className="check">✓</span> Advanced forecasting</li>
                            <li><span className="check">✓</span> Export tax reports</li>
                            <li><span className="check">✓</span> Investment tracking</li>
                            <li><span className="check">✓</span> Dedicated support</li>
                        </ul>

                        <button className="plan-btn btn-outline">Go Premium</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
