import { useTheme } from "../../contexts/ThemeContext";
import { FaMoon, FaSun } from "react-icons/fa";
import { BsMoonStarsFill } from "react-icons/bs";
import { PiSunFill } from "react-icons/pi";
import { IoMdSunny } from "react-icons/io";
import { IoMdMoon } from "react-icons/io";
import { BsSunFill } from "react-icons/bs";

import "./ThemeToggle.css";

const ThemeToggle = () => {
    const { isLightTheme, toggleTheme } = useTheme();

    return (
        <div className="toggle-switch" onClick={toggleTheme}>
            <div className={`switch ${isLightTheme ? "light" : "dark"}`}>
                {isLightTheme ? <BsSunFill className="icon" /> : <BsMoonStarsFill className="icon" />}
            </div>
        </div>
    );
};

export default ThemeToggle;
