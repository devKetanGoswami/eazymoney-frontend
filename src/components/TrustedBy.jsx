import React from 'react';
import './TrustedBy.css';

const TrustedBy = () => {
    return (
        <section className="trusted-section animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <p className="trusted-label">TRUSTED BY INNOVATIVE TEAMS WORLDWIDE</p>
            <div className="trusted-logos">
                {/* SVG placeholders for prominent fintech/tech partners */}
                <div className="logo-item">
                    <svg width="100" height="30" viewBox="0 0 100 30" fill="currentColor">
                        <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="18" fontWeight="bold" letterSpacing="1">VertoPay</text>
                    </svg>
                </div>
                <div className="logo-item">
                    <svg width="100" height="30" viewBox="0 0 100 30" fill="currentColor">
                        <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="20" fontWeight="900" fontStyle="italic">Nexus</text>
                    </svg>
                </div>
                <div className="logo-item">
                    <svg width="100" height="30" viewBox="0 0 100 30" fill="currentColor">
                        <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="18" fontWeight="600" letterSpacing="2">AURA</text>
                    </svg>
                </div>
                <div className="logo-item">
                    <svg width="100" height="30" viewBox="0 0 100 30" fill="currentColor">
                        <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="18" fontWeight="700">FluxCap</text>
                    </svg>
                </div>
                <div className="logo-item hide-mobile">
                    <svg width="100" height="30" viewBox="0 0 100 30" fill="currentColor">
                        <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="18" fontWeight="bold">Quantum</text>
                    </svg>
                </div>
            </div>
        </section>
    );
};

export default TrustedBy;
