import Image from "next/image";
import "./Hero.css";

export default function Hero() {
    return (
        <section className="hero" id="top">
            <div className="hero-container">
                <div className="hero-card">
                    <div className="hero-media" aria-hidden="true">
                        <Image
                            src="/images/hero-cogoetta.jpg"
                            alt=""
                            fill
                            priority
                            className="hero-img"
                        />
                        <div className="hero-overlay" />
                    </div>

                    {/* Contenido */}
                    <div className="hero-content">
                        <h1 className="hero-title">Maquillaje &amp; Skincare Consciente</h1>

                        <div className="hero-actions">
                            <a className="btn-primary" href="#catalogo">Ver catálogo</a>

                            <a
                                className="btn-secondary"
                                href="https://wa.me/57XXXXXXXXX"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Image
                                    src="/icons/whatsapp.svg"
                                    alt="Icono de WhatsApp"
                                    width={18}
                                    height={18}
                                />
                                <span>WhatsApp</span>
                            </a>
                        </div>
                    </div>

                </div>

                {/* Beneficios */}
                <div className="hero-badges" aria-label="Beneficios">
                    <div className="badge">
                        <Image src="/icons/cruelty-free.svg" alt="" width={30} height={30} />
                        <span className="badge-text">Cruelty-Free</span>
                    </div>
                    <div className="badge">
                        <Image src="/icons/vegan.svg" alt="" width={30} height={30} />
                        <span className="badge-text">Vegano</span>
                    </div>
                    <div className="badge">
                        <span className="badge-icon">🇨🇴</span>
                        <span className="badge-text">Envíos nacionales</span>
                    </div>
                    <div className="badge">
                        <Image src="/icons/friendly.svg" alt="" width={30} height={30} />
                        <span className="badge-text">Atención cercana</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
