import React from 'react';
import GlassCard from './GlassCard';
import './GoalWidget.css';

const GoalWidget = () => {
    return (
        <GlassCard className="goal-widget">
            <div className="goal-bg-image"></div>
            <div className="goal-overlay"></div>

            <div className="goal-content">
                <div className="goal-badge">Goal Target</div>
                <h3 className="goal-title">House by the Sukhna Lake Chandigarh</h3>

                <div className="goal-progress">
                    <div className="progress-labels">
                        <span className="current">$45,000</span>
                        <span className="target">$150,000</span>
                    </div>
                    <div className="goal-progress-bar">
                        <div className="goal-progress-fill" style={{ width: '30%' }}></div>
                    </div>
                    <div className="goal-eta">Estimated completion: <strong>Oct 2029</strong></div>
                </div>
            </div>
        </GlassCard>
    );
};

export default GoalWidget;
