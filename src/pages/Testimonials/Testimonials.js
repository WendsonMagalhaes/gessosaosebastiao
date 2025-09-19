// Testimonials.jsx
import React from "react";
import "./Testimonials.css";
// se quiser usar imagens reais descomente e ajuste o caminho
// import t1 from "../../assets/testimonial-1.jpg";
// import t2 from "../../assets/testimonial-2.jpg";

function getInitials(name = "") {
    return name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
}

export default function Testimonials() {
    const testimonials = [
        {
            text:
                "A Gesso São Sebastião fez a reforma completa da nossa loja em Moema, o resultado ficou espetacular! A agilidade, a pontualidade e, principalmente, o cuidado com os detalhes do acabamento e com a limpeza após a finalização do trabalho nos deixaram impressionados! Super recomendada!!!",
            author: "Grupo Bluray",
            // image: t1
        },
        {
            text:
                "Excelente atendimento em vários pontos: vieram fazer orçamento rápido, vieram fazer o serviço muito rápido, o preço bom. Excelente qualidade. E atende bem, com muita cordialidade. Recomendo e usarei novamente quando precisar de serviço de gesso e drywall.",
            author: "Soraia Prisco",
            // image: t2
        },
        {
            text:
                "A empresa do Sebastião é nota dez. Foram colocadas molduras de gesso em todo o teto do apartamento do meu filho. Ficou muito bom! Trabalho de primeira, entregue no prazo, instalação sem sujeira, ótima relação custo-benefício e excelente material. Pode contratar sem medo. Você não se arrependerá!",
            author: "Raquel Leone Cesar",
        },
        {
            text:
                "O atendimento do Sebastião é um importante diferencial. Comunicativo, responde às dúvidas rapidamente e nos envolve nas decisões para o serviço contratado. O serviço de instalação de drywall foi bem executado; equipe profissional e educada. Achei o preço justo para a qualidade entregue. Recomendo fortemente!",
            author: "Karina Suzuki",
        },
    ];

    return (
        <section id="testimonials" className="testimonials-section">
            <div className="testimonials-header">
                <h1>Depoimentos</h1>
                <p>Confira o que alguns de nossos clientes têm a dizer:</p>
            </div>

            <div className="testimonials-grid">
                {testimonials.map((t, i) => (
                    <article className="testimonial-card" key={i} aria-label={`Depoimento ${i + 1}`}>
                        {/* Marca d'água de aspas via pseudo (CSS) */}
                        <div className="testimonial-body">
                            <p className="testimonial-text">{t.text}</p>

                            <div className="testimonial-meta">
                                <div className="avatar-wrapper">
                                    {t.image ? (
                                        <img src={t.image} alt={t.author} className="avatar-img" />
                                    ) : (
                                        <div className="avatar-initials">{getInitials(t.author)}</div>
                                    )}
                                </div>
                                <div className="author">
                                    <div className="author-name">{t.author}</div>
                                    {/* se quiser mostrar cargo/empresa, descomente abaixo */}
                                    {/* <div className="author-role">Cliente</div> */}
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
