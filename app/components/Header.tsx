import Image from "next/image";
import "./Header.css";

export default function Header() {
    return (
        <header className="header">
            <div className="header-container">
                <a className="header-logo" href="#top" aria-label="Ir al inicio">
                    <Image
                        src="/images/logo_cogoetta_1.svg"
                        alt="Cogoettá logo"
                        width={140}
                        height={60}
                        priority
                    />
                </a>

                <nav className="header-nav" aria-label="Navegación principal">
                    <ul className="nav-links">
                        <li className="nav-item"><a href="#sobre">Sobre Nosotros</a></li>
                        <li className="nav-item"><a href="#envios">Envíos</a></li>
                        <li className="nav-item"><a href="#contacto">Contacto</a></li>
                    </ul>
                </nav>

                <div className="header-cta">
                    <a
                        href="#tienda"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-tienda"
                        aria-label="Ir a la tienda"
                    >
                        <Image
                            src="/icons/shopping-bag-4.svg"
                            alt=""
                            width={22}
                            height={22}
                            className="tienda-icon"
                        />
                        <span>Tienda</span>
                    </a>
                </div>
            </div>
        </header>
    );
}
