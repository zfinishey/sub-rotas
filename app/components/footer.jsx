import Link from "next/link";

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link href="/" className="logo-container">
                            <span className="logo-brand">SESI</span>
                            <span className="logo-badge">NEWS</span>
                        </Link>
                        <p>
                            O seu portal de notícias atualizadas sobre tecnologia, esportes, educação e inovação do SESI/SENAI.
                        </p>
                    </div>

                    <div>
                        <h4 className="footer-title">Navegação</h4>
                        <ul className="footer-links">
                            <li><Link href="/">Início</Link></li>
                            <li><Link href="/categorias">Categorias</Link></li>
                            <li><Link href="/categorias/esportes">Esportes</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="footer-title">Categorias</h4>
                        <ul className="footer-links">
                            <li><Link href="/categorias/esportes">Esportes & Saúde</Link></li>
                            <li><Link href="/categorias">Tecnologia & Futuro</Link></li>
                            <li><Link href="/categorias">Educação Profissional</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2026 SESI News. Todos os direitos reservados.</p>
                    <p>Desenvolvido para PFE - SENAI</p>
                </div>
            </div>
        </footer>
    );
}