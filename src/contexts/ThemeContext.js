// src/contexts/ThemeContext.js
import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [isLightTheme, setIsLightTheme] = useState(true);

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme) {
            setIsLightTheme(savedTheme === "light");
            document.body.className = savedTheme;
        }
    }, []);

    const toggleTheme = () => {
        setIsLightTheme((prev) => {
            const newTheme = prev ? "dark" : "light";
            document.body.className = newTheme;
            localStorage.setItem("theme", newTheme);
            return !prev;
        });
    };

    return (
        <ThemeContext.Provider value={{ isLightTheme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => useContext(ThemeContext);
