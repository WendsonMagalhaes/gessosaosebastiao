import "./About.css";
import Button from "../../components/Button/Button"; // se já tiver o botão
import bgShape from "../../assets/bg-02.jpg"; // substitua pela sua imagem decorativa

function About() {
    return (
        <section id="about" className="about-section">
            {/* Imagem decorativa por trás */}
            <img src={bgShape} alt="Decorativo" className="about-bg" />

            {/* Conteúdo principal */}
            <div className="about-content">
                <h1>Quem Somos</h1>
                <p>
                    A Gesso São Sebastião é uma empresa especializada no seguimento de gesso e drywall,
                    que se destaca por oferecer serviços de qualidade e entregar o melhor
                    custo-benefício ao cliente, no menor tempo possível.
                </p>
                <p>
                    Com uma equipe altamente capacitada e materiais de primeira linha, estamos
                    prontos para atender a todas as demandas de nossos clientes de forma eficiente
                    e eficaz.
                </p>
                <p>
                    Nosso maior objetivo é entregar um acabamento de alto padrão, com comprometimento
                    e dedicação, buscando não apenas atender às expectativas dos clientes, mas também
                    estabelecer parcerias duradouras.
                </p>
                <div className="about-content-button">
                    <Button variant="blue">Conheça nossos serviços</Button>

                </div> </div>
        </section>
    );
}

export default About;
