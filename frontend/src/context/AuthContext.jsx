import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({children}) => {

    // Load the saved user from localStorage when the app starts
    const[user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        
        // Convert saved JSON data back to an object, or return null if no user
        return savedUser
        ? JSON.parse(savedUser) : null;
    });

    //Login function
    const login = (data) => {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setUser(data.user);
    }

    //Logout function
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);
    };

    return(

        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                isAuthenticated: Boolean(user),
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};