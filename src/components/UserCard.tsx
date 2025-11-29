// src/components/UserCard.tsx
import React from 'react';
import './UserCard.css';

export interface UserCardProps {
    user: {
        name: string;
        position: string;
        department: string;
        email: string;
        phone?: string;
        fillPercentage: number;
        creditScore: number;
        monthlyIncome: string;
        requestedAmount: string;
        employmentYears: string;
        existingLoans: string;
    };
}

export const UserCard: React.FC<UserCardProps> = ({ user }) => {
    return (
        <div className="user-card">
            <div className="card-header">
                <h2>Клиент</h2>
                <span className="check-icon"></span>
            </div>

            <div className="customer-info">
                <div className="info-row">
                    <span className="label">👤 Customer Name</span>
                    <span className="value">{user.name}</span>
                </div>
                <div className="info-row">
                    <span className="label">ID:</span>
                    <span className="value">{user.department}</span>
                    <span className="badge">{user.position}</span>
                </div>
            </div>

            <div className="divider"></div>

            <div className="detail-list">
                <div className="detail-item">
                    <span className="icon">📅</span>
                    <span className="label">Application Date</span>
                    <span className="value">2024-11-28</span>
                </div>
                <div className="detail-item">
                    <span className="icon">📊</span>
                    <span className="label">Credit Score</span>
                    <span className="value score-high">{user.creditScore}</span>
                </div>
                <div className="detail-item">
                    <span className="icon">💰</span>
                    <span className="label">Monthly Income</span>
                    <span className="value">{user.monthlyIncome}</span>
                </div>
                <div className="detail-item">
                    <span className="icon">📄</span>
                    <span className="label">Requested Amount</span>
                    <span className="value">{user.requestedAmount}</span>
                </div>
                <div className="detail-item">
                    <span className="icon">💼</span>
                    <span className="label">Employment Years</span>
                    <span className="value">{user.employmentYears}</span>
                </div>
                <div className="detail-item">
                    <span className="icon">🔁</span>
                    <span className="label">Existing Loans</span>
                    <span className="value">{user.existingLoans}</span>
                </div>
            </div>

            <div className="action-section">
                <button className="process-btn">Одобрить</button>
                <div className="action-buttons">
                    <button className="request-btn">Запросить информацию</button>
                    <button className="decline-btn">Отказать</button>
                </div>
            </div>
        </div>
    );
};