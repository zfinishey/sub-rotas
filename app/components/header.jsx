import Link from "next/link";

export default function Header() {
    return (
        <header className="site-header">
            <div className="container header-inner">
                <Link href="/" className="logo-container">
                    <span className="logo-brand">SESI</span>
                    <span className="logo-badge">NEWS</span>
                </Link>
                <nav className="nav-menu">
                    <ul>
                        <li>
                            <Link href="/" className="nav-link">Home</Link>
                        </li>
                        <li>
                            <Link href="/categorias" className="nav-link">Categorias</Link>
                        </li>
                        <li>
                            <Link href="/categorias/esportes" className="nav-link">Esportes</Link>
                        </li>
                    </ul>
                </nav>
                <div className="header-actions">
                    <button className="btn-primary">Newsletter</button>
                </div>
            </div>
        </header>
    );
}