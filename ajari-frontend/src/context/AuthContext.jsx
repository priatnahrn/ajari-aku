import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Sync session on mount
    useEffect(() => {
        const verifySession = async () => {
            try {
                setLoading(true);
                // Cek localStorage dulu untuk immediate render (optimistik)
                // tapi jangan set loading false dulu sampai validasi backend selesai
                const storedUser = localStorage.getItem("user");
                if (storedUser) {
                    // Opsional: set user sementara, tapi lebih aman tunggu backend
                    // setUser(JSON.parse(storedUser)); 
                }

                // Verifikasi ke backend (source of truth)
                // Pastikan endpoint ini sesuai dengan backend Anda
                const response = await axios.get("http://localhost:5000/api/auth/me", {
                    withCredentials: true
                });

                if (response.data.status === "success" && response.data.data) {
                    const userData = response.data.data;
                    setUser(userData);
                    // Update localStorage
                    localStorage.setItem("user", JSON.stringify(userData));
                } else {
                    throw new Error("Invalid session response");
                }

            } catch (error) {
                console.log("Session verification failed or not logged in:", error.message);
                // Jika gagal verifikasi, clear sesi
                setUser(null);
                localStorage.removeItem("user");
            } finally {
                setLoading(false);
            }
        };

        verifySession();
    }, []);

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
    };

    const logout = async () => {
        try {
            await axios.post("http://localhost:5000/api/auth/logout", {}, { withCredentials: true });
        } catch (error) {
            console.error("Logout error", error);
        }
        setUser(null);
        localStorage.removeItem("user");
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
