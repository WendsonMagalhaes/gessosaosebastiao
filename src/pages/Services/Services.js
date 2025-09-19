"use client";
import { useState, useEffect } from "react";
import "./Services.css";
import imageBg01 from "../../assets/bg-01.jpg";
import imageBg02 from "../../assets/bg-02.jpg";
import imageBg03 from "../../assets/bg-03.jpg";
import Button from "../../components/Button/Button";

const servicesData = {
    forro: {
        title: "Elegância prática: forros de gesso acartonado para sua casa",
        description:
            "Forro de gesso acartonado é popular na decoração, esconde imperfeições, permite embutir iluminação e passagem de tubulações. É versátil e fácil de instalar, proporcionando um acabamento sem trincas em vários ambientes.",
    },
    drywall: {
        title: "Drywall: Versatilidade e Economia na Sua Decoração",
        description:
            "Drywall é uma parede versátil e econômica, usada para divisão de ambientes sem argamassa, com possibilidade de isolamento acústico e térmico e reforço para TV e itens de decoração. Ideal para apartamentos, escritórios, casas ou comércios.",
    },
    sanca: {
        title: "Sanca de Gesso Iluminada: Personalize Seu Ambiente",
        description:
            "Sanca de gesso personalizada com iluminação interna aumenta as possibilidades de luz no ambiente, proporcionando pontos de luz direta ou indireta. Deixa a casa mais aconchegante e elegante.",
    },
};

const galleryImages = [
    { src: imageBg01, title: "Trabalho 1" },
    { src: imageBg02, title: "Trabalho 2" },
    { src: imageBg03, title: "Trabalho 3" },
    { src: imageBg01, title: "Trabalho 4" },
    { src: imageBg02, title: "Trabalho 5" },
    { src: imageBg03, title: "Trabalho 6" },
];

export default function Services() {
    const [activeTab, setActiveTab] = useState("forro");
    const [isMobile, setIsMobile] = useState(false);

    const total = galleryImages.length;
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const itemsPerView = isMobile ? 1 : 3;
    const maxIndex = Math.max(0, total - itemsPerView);

    // modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalIndex, setModalIndex] = useState(0);

    const openModal = (index) => {
        setModalIndex(index);
        setIsModalOpen(true);
    };

    const closeModal = () => setIsModalOpen(false);
    const modalPrev = () => setModalIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
    const modalNext = () => setModalIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));

    // autoplay
    useEffect(() => {
        if (isPaused || total <= itemsPerView) return;
        const id = setInterval(() => {
            setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
        }, 3500);
        return () => clearInterval(id);
    }, [isPaused, maxIndex, total]);

    const goToSlide = (index) => {
        const idx = Math.min(Math.max(0, index), maxIndex);
        setCurrentIndex(idx);
    };

    const prev = () => goToSlide(currentIndex - 1);
    const next = () => goToSlide(currentIndex + 1);

    const trackWidthPercent = (total * 100) / itemsPerView;
    const translatePercentOfTrack = (currentIndex * 100) / total;

    return (
        <section id="services" className="services-section">
            <div className="services-header">
                <h1 className="services-title">Nossos Serviços</h1>
                <p>
                    Conheça alguns dos serviços oferecidos pela <strong>Gesso São Sebastião</strong>:
                </p>
            </div>

            {/* Abas Desktop */}
            {!isMobile && (
                <div className="tabs-container">
                    <div className="tabs-desktop">
                        {Object.keys(servicesData).map((key) => (
                            <button
                                key={key}
                                className={activeTab === key ? "active" : ""}
                                onClick={() => setActiveTab(key)}
                            >
                                {key === "forro" && "Forro de Gesso Acartonado"}
                                {key === "drywall" && "Parede de Drywall"}
                                {key === "sanca" && "Sanca de Gesso"}
                            </button>
                        ))}
                    </div>

                    {activeTab && (
                        <div className="tab-content">
                            <h2>{servicesData[activeTab].title}</h2>
                            <p>{servicesData[activeTab].description}</p>
                            <div className="tab-content-button">
                                <Button variant="blue" padding="8px 8px">Saiba mais</Button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Accordion Mobile */}
            {isMobile && (
                <div className="tabs-mobile">
                    {Object.keys(servicesData).map((key) => (
                        <div className="accordion-item" key={key}>
                            <button
                                className={`accordion-title ${activeTab === key ? "active" : ""}`}
                                onClick={() => setActiveTab(activeTab === key ? "" : key)}
                            >
                                {key === "forro" && "Forro de Gesso Acartonado"}
                                {key === "drywall" && "Parede de Drywall"}
                                {key === "sanca" && "Sanca de Gesso"}
                                <span className={`arrow ${activeTab === key ? "open" : ""}`}>▾</span>
                            </button>
                            {activeTab === key && (
                                <div className="accordion-content open">
                                    <h2>{servicesData[key].title}</h2>
                                    <p>{servicesData[key].description}</p>
                                    <div className="tab-content-button">
                                        <Button variant="blue" padding="8px 8px">Saiba mais</Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* GALERIA */}
            <div
                className="services-gallery"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                <h2>Trabalhos Realizados</h2>

                <div className="gallery-slider">
                    <button className="nav prev" onClick={prev} aria-label="Anterior">❮</button>

                    <div className="gallery-viewport">
                        <div
                            className="gallery-track"
                            style={{
                                width: `${trackWidthPercent}%`,
                                transform: `translateX(-${translatePercentOfTrack}%)`,
                            }}
                        >
                            {galleryImages.map((img, i) => (
                                <div
                                    className="gallery-item"
                                    key={i}
                                    style={{ flex: `0 0 ${100 / total}%` }}
                                    onClick={() => openModal(i)}
                                >
                                    <img src={img.src} alt={img.title} />
                                    <p className="gallery-caption">{img.title}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className="nav next" onClick={next} aria-label="Próximo">❯</button>
                </div>

                <div className="gallery-dots">
                    {galleryImages.map((_, i) => (
                        <button
                            key={i}
                            className={`dot ${i === currentIndex ? "active" : ""}`}
                            onClick={() => goToSlide(i)}
                            aria-label={`Ir para imagem ${i + 1}`}
                        />
                    ))}
                </div>
            </div>

            {/* MODAL */}
            {isModalOpen && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={closeModal}>✕</button>
                        <button className="modal-nav prev" onClick={modalPrev}>❮</button>
                        <div className="modal-image">
                            <img src={galleryImages[modalIndex].src} alt={galleryImages[modalIndex].title} />
                            <p>{galleryImages[modalIndex].title}</p>
                        </div>
                        <button className="modal-nav next" onClick={modalNext}>❯</button>
                        <div className="modal-thumbs">
                            {galleryImages.map((img, i) => (
                                <img
                                    key={i}
                                    src={img.src}
                                    alt={img.title}
                                    className={i === modalIndex ? "thumb active" : "thumb"}
                                    onClick={() => setModalIndex(i)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <div className="cta-section">
                <p>Satisfação 100% garantida! Confie na Gesso São Sebastião para um resultado impecável e duradouro!</p>
                <Button variant="white" padding="18px 20px" fontSize="16px">(83) 99999-9999</Button>
            </div>
        </section>
    );
}
