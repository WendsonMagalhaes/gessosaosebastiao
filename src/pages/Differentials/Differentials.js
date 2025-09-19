// Differentials.jsx
import { useEffect, useRef, useState } from "react";
import "./Differentials.css";
import { FaClock, FaUsers, FaTruck, FaTools } from "react-icons/fa";

function Differentials() {
    const [visible, setVisible] = useState(false);
    const sectionRef = useRef(null);

    const items = [
        { icon: <FaClock />, title: "Agilidade no orçamento" },
        { icon: <FaUsers />, title: "Equipe de profissionais especializados" },
        { icon: <FaTruck />, title: "Pontualidade na entrega" },
        { icon: <FaTools />, title: "Materiais cuidadosamente selecionados" },
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setVisible(true);
                }
            },
            { threshold: 0.3 } // 30% visível já ativa
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    return (
        <section
            id="differentials"
            ref={sectionRef}
            className={`differentials-section ${visible ? "visible" : ""}`}
        >
            <h1 className="differentials-title">Nossos Diferenciais</h1>
            <div className="differentials-grid">
                {items.map((item, index) => (
                    <div
                        key={index}
                        className={`differential-card ${visible ? "show" : ""}`}
                        style={{ "--delay": `${index * 0.2}s` }}
                    >
                        <div className="icon">{item.icon}</div>
                        <p>{item.title}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Differentials;
