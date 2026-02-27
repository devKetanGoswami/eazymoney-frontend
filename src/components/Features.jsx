import React from 'react';
import { PieChart, ShieldCheck, Zap, Smartphone, Globe, BarChart3 } from 'lucide-react';
import './Features.css';

const Features = () => {
    const featuresList = [
        {
            icon: <PieChart size={24} />,
            title: 'Smart Analytics',
            description: 'Gain deep insights into your spending habits with AI-driven categorization.'
        },
        {
            icon: <ShieldCheck size={24} />,
            title: 'Bank-grade Security',
            description: 'Your data is secured with 256-bit encryption and multi-factor authentication.'
        },
        {
            icon: <Zap size={24} />,
            title: 'Instant Transfers',
            description: 'Move money between your accounts or to friends instantly with zero hidden fees.'
        },
        {
            icon: <Smartphone size={24} />,
            title: 'Mobile First',
            description: 'Manage your entire portfolio from your pocket with our beautifully designed app.'
        },
        {
            icon: <Globe size={24} />,
            title: 'Multi-currency',
            description: 'Hold, exchange, and spend in over 40 global currencies at the real exchange rate.'
        },
        {
            icon: <BarChart3 size={24} />,
            title: 'Goal Tracking',
            description: 'Set custom financial goals and track your progress with automated savings rules.'
        }
    ];

    return (
        <section id="features" className="features-section">
            <div className="features-header">
                <span className="section-badge">Platform Features</span>
                <h2 className="section-title">Everything you need to grow your wealth</h2>
                <p className="section-description">
                    Powerful tools engineered for simplicity. We stripped away the complexity so you can focus on what matters most — your financial freedom.
                </p>
            </div>

            <div className="features-grid">
                {featuresList.map((feature, index) => (
                    <div key={index} className="feature-card glass-panel">
                        <div className="icon-container-feature">
                            {feature.icon}
                        </div>
                        <h3 className="feature-title">{feature.title}</h3>
                        <p className="feature-desc">{feature.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Features;
