import React from 'react';
import GlassCard from './GlassCard';
import './SavingWidget.css';

const SavingWidget = () => {
    return (
        <GlassCard className="saving-widget">
            <div className="widget-header">
                <h3>Saving Budgets</h3>
                <span className="period">Monthly</span>
            </div>

            <div className="budgets-list">
                <div className="budget-item">
                    <div className="budget-info">
                        <div className="budget-icon" style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--neon-blue)' }}>
                            🚗
                        </div>
                        <div className="budget-details">
                            <h4>New Car Fund</h4>
                            <span className="budget-amount">$12,000 / $25,000</span>
                        </div>
                    </div>
                    <div className="linear-progress-bg">
                        <div className="linear-progress-fill" style={{ width: '48%', background: 'var(--neon-blue)' }}></div>
                    </div>
                </div>

                <div className="budget-item">
                    <div className="budget-info">
                        <div className="budget-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--neon-emerald)' }}>
                            ✈️
                        </div>
                        <div className="budget-details">
                            <h4>Trip to Japan</h4>
                            <span className="budget-amount">$4,500 / $5,000</span>
                        </div>
                    </div>
                    <div className="linear-progress-bg">
                        <div className="linear-progress-fill" style={{ width: '90%', background: 'var(--neon-emerald)' }}></div>
                    </div>
                </div>
            </div>
        </GlassCard>
    );
};

export default SavingWidget;
