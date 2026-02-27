import React from 'react';
import TotalBalanceWidget from './TotalBalanceWidget';
import ExpenseWidget from './ExpenseWidget';
import SavingWidget from './SavingWidget';
import GoalWidget from './GoalWidget';
import './DashboardLayout.css';

const DashboardLayout = () => {
    return (
        <div className="dashboard-grid animate-fade-in">
            <div className="grid-item central-card">
                <TotalBalanceWidget />
            </div>

            <div className="grid-item side-card">
                <ExpenseWidget />
            </div>

            <div className="grid-item side-card">
                <SavingWidget />
            </div>

            <div className="grid-item goal-card">
                <GoalWidget />
            </div>
        </div>
    );
};

export default DashboardLayout;
