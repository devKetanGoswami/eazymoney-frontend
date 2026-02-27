import React from 'react';
import { ArrowRight } from 'lucide-react';
import './FinalCTA.css';

const FinalCTA = () => {
    return (
        <section className="final-cta-section">
            <div className="cta-container glass-panel">
                <div className="cta-glow"></div>

                <div className="cta-content">
                    <h2 className="cta-title">Ready to accelerate your financial freedom?</h2>
                    <p className="cta-description">
                        Join over 500,000 smart investors who have stopped tracking past expenses and started building future wealth. Secure onboarding takes less than 2 minutes.
                    </p>

                    <div className="cta-actions">
                        <button className="cta-button primary-glow">
                            Create Free Account
                            <div className="arrow-icon">
                                <ArrowRight size={16} strokeWidth={2.5} />
                            </div>
                        </button>
                        <button className="cta-button secondary-outline">
                            Contact Sales
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FinalCTA;
