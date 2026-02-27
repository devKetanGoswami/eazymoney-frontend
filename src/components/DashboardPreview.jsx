import React from 'react';
import DashboardLayout from './DashboardLayout';
import './DashboardPreview.css';

const DashboardPreview = () => {
    return (
        <section className="dashboard-preview-section animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="preview-header">
                <span className="section-badge">Intuitive Interface</span>
                <h2 className="section-title">See your whole financial life in one place</h2>
            </div>

            <div className="preview-container">
                {/* Glow behind the dashboard */}
                <div className="preview-glow"></div>

                {/* App Window Frame */}
                <div className="app-window glass-panel">
                    <div className="window-header">
                        <div className="window-controls">
                            <span className="control close"></span>
                            <span className="control minimize"></span>
                            <span className="control maximize"></span>
                        </div>
                        <div className="window-title">EazyMoney App</div>
                    </div>

                    <div className="window-content">
                        {/* We reuse the existing DashboardLayout inside this frame */}
                        <div className="dashboard-scale-wrapper">
                            <DashboardLayout />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DashboardPreview;
