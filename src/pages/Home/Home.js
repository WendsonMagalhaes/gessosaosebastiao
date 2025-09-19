import { useState, useEffect } from "react";
import Button from "../../components/Button/Button";
import "./Home.css";

import slide1 from "../../assets/SANCA-DE-GESSO-1-1-2.jpg";
import slide2 from "../../assets/FORRO-DE-GESSO-ACARTONADO-2-2-2.jpg";
import slide3 from "../../assets/SANCA-DE-GESSO-3-2-2.jpg";
const slides = [
    {
        image: slide1,
        text: "Transformamos sua casa com qualidade e estilo",
    },
    {
        image: slide2,
        text: "Projetos modernos e personalizados para você",
    },
    {
        image: slide3,
        text: "Realize o seu sonho com a Impacta Gesso",
    },
];

function Home() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);

    return (
        <section id="home" className="home-section">
            <div className="slider-container">
                <div className="slide" style={{ backgroundImage: `url(${slides[current].image})` }}>
                    <div className="slide-overlay">
                        <h2 className="slide-overlay-text">{slides[current].text}</h2>
                        <div className="slide-overlay-button">
                            <Button variant="blue" padding="18px 14px">Solicitar Orçamento</Button>
                        </div>
                    </div>
                    <button className="prev" onClick={prevSlide}>
                        &#10094;
                    </button>
                    <button className="next" onClick={nextSlide}>
                        &#10095;
                    </button>
                </div>
            </div>

            <div className="cta-section">
                <p>Conte com a Gesso São Sebastião para tirar o seu sonho do papel!</p>
                <Button variant="white" padding="18px 14px" fontSize="16px">Solicitar Orçamento</Button>
            </div>
        </section>
    );
}

export default Home;
