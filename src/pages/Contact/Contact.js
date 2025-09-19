// Contact.jsx
import Button from "../../components/Button/Button";
import "./Contact.css";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { FaMapMarkerAlt, FaClock } from "react-icons/fa";


function Contact() {
    return (
        <section id="contact" className="contact-section">
            <div className="contact-header">
                <h1>Contato</h1>
                <p>Entre em contato conosco! Teremos o maior prazer em atendê-lo(a)!</p>
            </div>

            <div className="contact-top-row">
                {/* Lado esquerdo: Formulário */}
                <div className="contact-form">
                    <form>
                        <input type="text" placeholder="Nome" required />
                        <input type="email" placeholder="Email" required />
                        <input type="tel" placeholder="Telefone" />
                        <textarea placeholder="Mensagem" rows="6" required></textarea>
                        <div className="contact-form--button">
                            <Button type="submit" variant="blue">Enviar</Button>
                        </div>
                    </form>
                </div>

                {/* Lado direito: Contato rápido */}
                <div className="contact-quick-info">
                    <ul>
                        <li>
                            <a
                                href="https://wa.me/5583999756869"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaWhatsapp className="icon" />
                                (83) 99975-6869
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://wa.me/5583988806061"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaWhatsapp className="icon" />
                                (83) 98880-6061
                            </a>
                        </li>
                        <li>
                            <a href="mailto:gessosaosebastiao@gmail.com">
                                <FaEnvelope className="icon" />
                                gessosaosebastiao@gmail.com
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="contact-bottom-row">
                {/* Infos com ícones */}
                <div className="contact-bottom-info">
                    <div className="info-item">
                        <FaMapMarkerAlt className="icon" />
                        <div>
                            <h4>Endereço</h4>
                            <p>Rua Raimundo Nonato da Nobrega – 18 – Palmeira</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <FaClock className="icon" />
                        <div>
                            <h4>Horário de Funcionamento</h4>
                            <p>Seg - Sex: 08:00 - 18:00</p>
                        </div>
                    </div>
                </div>

                {/* Google Maps */}
                <div className="map-container">
                    <iframe
                        title="Google Maps"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.123456!2d-35.8975728!3d-7.208747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7ac1fc95e757177:0x18bcc18d5dda8384!2z0JrQvtC70YzQvdC-!5e0!3m2!1spt-BR!2sbr!4v1633024800000"
                        width="100%"
                        height="400"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                    ></iframe>
                </div>
            </div>
        </section>
    );
}

export default Contact;
