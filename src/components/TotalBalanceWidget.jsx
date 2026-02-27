import React from 'react';
import GlassCard from './GlassCard';
import './TotalBalanceWidget.css';

const TotalBalanceWidget = () => {
    return (
        <GlassCard className="total-balance-widget">
            <div className="balance-header">
                <h2 className="title">Total Balance</h2>
                <span className="badge">+2.4% this month</span>
            </div>

            <div className="balance-amount text-gradient">
                $124,562.00
            </div>

            <div className="balance-stats">
                <div className="stat-item">
                    <div className="stat-label">Income</div>
                    <div className="stat-value income">+$12,450.00</div>
                </div>
                <div className="divider"></div>
                <div className="stat-item">
                    <div className="stat-label">Expenses</div>
                    <div className="stat-value expense">-$4,230.00</div>
                </div>
            </div>

            <div className="action-buttons">
                <button className="btn btn-primary">Transfer</button>
                <button className="btn btn-secondary">Request</button>
            </div>
        </GlassCard>
    );
};

export default TotalBalanceWidget;
