import axios from 'axios';
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); 
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                if (token) {
                    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                    const { data } = await axios.get('/api/user/me');
                    setUser(data);
                }
            } catch (err) {
                console.log('Error fetching user:', err);
                logout();
            } finally {
                setLoading(false)
            }
        };
        fetchUser();
    }, [token]);

    const login = async (credentials) => {
        const { data } = await axios.post('/api/auth/login',credentials);
        localStorage.setItem('token', data.token);
        setToken(data.token);
        setUser(data.user);
    };

    const register = async (userData) => {
        const { data } = await axios.post("/api/auth/register", userData);
        localStorage.setItem("token", data.token);
        setToken(data.token);
        setUser(data.user);
    };

    const logout = () => {
        localStorage.removeItem('token');
        delete axios.defaults.headers.common['Authorization'];
        setUser(null);
        setToken(null);
    };


    return (
        <AuthContext.Provider
        value = {{
            user,
            setUser,
            token,
            loading,
            login,
            register,
            logout,
        }}
        >
            { children }
            </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);


   