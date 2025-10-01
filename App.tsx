
import React from 'react';
import { useAuth } from './hooks/useAuth.tsx';
import LoginPage from './components/LoginPage.tsx';
import AdminDashboard from './components/AdminDashboard.tsx';
import StaffDashboard from './components/StaffDashboard.tsx';
import { Role } from './types.ts';
import './index.css';
// FIX: Removed unused and misspelled import for 'AprioriLogo' which was causing a compilation error.

const App: React.FC = () => {
    const { user } = useAuth();

    const renderDashboard = () => {
        if (!user) return <LoginPage />;
        switch (user.role) {
            case Role.Admin:
                return <AdminDashboard />;
            case Role.Staff:
                return <StaffDashboard />;
            default:
                return <LoginPage />;
        }
    };

    return (
        <div className="min-h-screen bg-[#F7F7F7]">
            {renderDashboard()}
        </div>
    );
};

export default App;
