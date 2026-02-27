import React from 'react';
import './FloatingCard.css';

const FloatingCard = () => {
    return (
        <div className="floating-card-wrapper">
            <div className="center-glow"></div>

            {/* Blurred Background Elements */}
            <div className="bg-element left-chart">
                <svg viewBox="0 0 100 100" className="chart-ring">
                    <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.05)" strokeWidth="8" fill="none" />
                    <circle cx="50" cy="50" r="40" stroke="#00BFFF" strokeWidth="8" fill="none" strokeDasharray="250" strokeDashoffset="60" />
                </svg>
                <div className="element-text">
                    <span className="amt">$1,250</span>
                    <span className="lbl">Expenses</span>
                </div>
            </div>

            <div className="bg-element bottom-savings">
                <div className="saving-row">
                    <div className="dot"></div>
                    <div className="details">
                        <span className="name">Savings</span>
                        <span className="val">$8,450</span>
                    </div>
                </div>
            </div>

            <div className="bg-element right-transactions">
                <div className="tx-row">
                    <div className="tx-icon"></div>
                    <div className="tx-details">
                        <span className="tx-name">Apple Store</span>
                        <span className="tx-val">-$120.00</span>
                    </div>
                </div>
                <div className="tx-row">
                    <div className="tx-icon"></div>
                    <div className="tx-details">
                        <span className="tx-name">Netflix</span>
                        <span className="tx-val">-$15.99</span>
                    </div>
                </div>
            </div>

            {/* Main Centerpiece Card */}
            <div className="floating-card">
                <div className="card-top-highlight"></div>
                <div className="card-content">
                    <span className="card-label">Total Balance</span>
                    <h2 className="card-amount">$5,237.34</h2>
                    <span className="card-sub-label">Expenses</span>
                </div>
            </div>
        </div>
    );
};

export default FloatingCard;
