
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { User, Role } from '../types.ts';
import { USERS } from '../constants.ts';

interface AuthContextType {
    user: User | null;
    login: (email: string, pass: string) => boolean;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);

    const login = (email: string, pass: string): boolean => {
        const foundUser = USERS.find(u => u.email === email);
        // In a real app, passwords would be hashed. This is for demo purposes.
        if (foundUser && ((foundUser.role === Role.Admin && pass === 'admin123') || (foundUser.role === Role.Staff && pass === 'staff123'))) {
            if (foundUser.status === 'active') {
                setUser(foundUser);
                return true;
            }
        }
        return false;
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};