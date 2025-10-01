import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth.tsx';
import { AprioriLogo } from './icons.tsx';

const LoginPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!login(email, password)) {
            setError('Invalid credentials or user disabled.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-10 space-y-8 bg-white rounded-2xl shadow-sm border border-gray-200">
                <div className="flex justify-center">
                    <AprioriLogo />
                </div>
                <h2 className="text-2xl font-bold text-center text-gray-700 font-serif">
                    Analytics Platform
                </h2>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="email-address" className="sr-only">Email address</label>
                            <input
                                id="email-address"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-gray-300 bg-white placeholder-gray-500 text-black focus:outline-none focus:ring-2 focus:ring-red-700 focus:border-red-700 sm:text-sm"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="sr-only">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-gray-300 bg-white placeholder-gray-500 text-black focus:outline-none focus:ring-2 focus:ring-red-700 focus:border-red-700 sm:text-sm"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    {error && <p className="text-sm text-center text-red-600">{error}</p>}

                    <div>
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-red-800 hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-700 transition duration-150 ease-in-out"
                        >
                            Sign in
                        </button>
                    </div>
                </form>
                 <div className="text-center text-xs text-gray-500 pt-4">
                    <p>Admin: admin@apriori.com / admin123</p>
                    <p>Staff: staff@apriori.com / staff123</p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
