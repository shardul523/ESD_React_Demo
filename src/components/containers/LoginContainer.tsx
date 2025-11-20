
import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { Login } from "../presentation/Login";

export const LoginContainer: React.FC = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleLogin = async (username: string, password: string) => {
        try {
            setError('');
            await login(username, password);
            navigate('/products');
        } catch (err) {
            setError('Invalid credentials. Please try again.');
        }
    };

    return <Login onLogin={handleLogin} error={error} />;
};
