import React from 'react';
import GlassCard from './GlassCard';
import './ExpenseWidget.css';

const ExpenseWidget = () => {
    // Simple SVG circular progress
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const percent = 65;
    const strokeDashoffset = circumference - (percent / 100) * circumference;

    return (
        <GlassCard className="expense-widget">
            <div className="widget-header">
                <h3>Expense Report</h3>
                <span className="period">This Week</span>
            </div>

            <div className="expense-content">
                <div className="progress-container">
                    <svg className="progress-svg" viewBox="0 0 100 100">
                        <circle
                            className="progress-bg"
                            cx="50" cy="50" r={radius}
                        />
                        <circle
                            className="progress-bar"
                            cx="50" cy="50" r={radius}
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                        />
                    </svg>
                    <div className="progress-text">
                        <span className="percent">65%</span>
                        <span className="label">Used</span>
                    </div>
                </div>

                <div className="expense-details">
                    <div className="expense-row">
                        <div className="dot food"></div>
                        <div className="category">Food & Dining</div>
                        <div className="amount">$450</div>
                    </div>
                    <div className="expense-row">
                        <div className="dot transport"></div>
                        <div className="category">Transport</div>
                        <div className="amount">$120</div>
                    </div>
                    <div className="expense-row">
                        <div className="dot entertainment"></div>
                        <div className="category">Entertainment</div>
                        <div className="amount">$280</div>
                    </div>
                </div>
            </div>
        </GlassCard>
    );
};

export default ExpenseWidget;
