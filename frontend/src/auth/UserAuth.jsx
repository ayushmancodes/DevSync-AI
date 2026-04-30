import React, { useContext, useEffect } from 'react'
import { UserContext } from '../context/user.context'
import { useNavigate } from 'react-router-dom'

const UserAuth = ({ children }) => {
    const { user, loading } = useContext(UserContext);
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    useEffect(() => {
        if (!loading) {
            if (!token || !user) {
                navigate('/login');
            }
        }
    }, [loading, user, token, navigate]);

    if (loading) {
        return <div className="h-screen w-screen flex items-center justify-center bg-gray-900 text-white">Loading...</div>;
    }

    return user ? children : null;
}

export default UserAuth;