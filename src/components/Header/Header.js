import { useEffect, useState } from "react";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import "./Header.css";
import { LuInstagram } from "react-icons/lu";
import { FaSquareFacebook, FaBars } from "react-icons/fa6";
import Button from "../Button/Button";
import { FaTimes } from "react-icons/fa";
import logoImgBranca from "../../assets/logo-branca.svg"
import logoImgAzul from "../../assets/logo-azul.svg"


function Header({ sections, activeSection, theme, setTheme }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth <= 768);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    useEffect(() => {
        if (isMobile) return; // no mobile não muda com scroll
        const onScroll = () => setScrolled(window.scrollY > 80);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, [isMobile]);

    return (
        <header className={`header ${scrolled ? "scrolled" : ""}`}>
            {(!scrolled || isMobile) ? (
                <div className="header-top">
                    <div className="top-bar">
                        <div className="top-bar-left">
                            <a href="https://wa.me/seunumero">83 99999-9999</a> |
                            <Button variant="white-outline" fontSize="12px" padding="10px 10px">Solicitar Orçamento</Button>
                        </div>
                        <div className="top-bar-right">
                            <div className="social">
                                <a href="#"><LuInstagram size={24} /></a>
                                <a href="#"><FaSquareFacebook size={24} /></a>
                            </div>
                            <ThemeToggle theme={theme} setTheme={setTheme} />
                        </div>
                    </div>

                    <div className="logo">
                        <img src={logoImgBranca} alt="Impacta Gesso" />
                    </div>

                    <button
                        className="menu-toggle"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <FaBars />
                    </button>

                    <nav className={`nav ${menuOpen ? "open" : ""}`}>
                        <button
                            className="close-btn"
                            onClick={() => setMenuOpen(false)}
                        >
                            <FaTimes />
                        </button>
                        {sections.map((s) => (
                            <a
                                key={s.id}
                                href={`#${s.id}`}
                                className={activeSection === s.id ? "active" : ""}
                                onClick={() => setMenuOpen(false)}
                            >
                                {s.label}
                            </a>
                        ))}
                    </nav>
                </div>
            ) : (
                <div className="header-scrolled">
                    <div className="logo">
                        <img src={logoImgAzul} alt="Impacta Gesso" />

                    </div>
                    <button
                        className="menu-toggle"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <FaBars />
                    </button>
                    <nav className={`nav ${menuOpen ? "open" : ""}`}>
                        <button
                            className="close-btn"
                            onClick={() => setMenuOpen(false)}
                        >
                            <FaTimes />
                        </button>
                        {sections.map((s) => (
                            <a
                                key={s.id}
                                href={`#${s.id}`}
                                className={activeSection === s.id ? "active" : ""}
                                onClick={() => setMenuOpen(false)}
                            >
                                {s.label}
                            </a>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
}

export default Header;
