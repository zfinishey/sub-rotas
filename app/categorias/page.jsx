import Header from "../components/header";
import Footer from "../components/footer";
import Link from "next/link";

export default function Categorias() {
    const categoriasList = [
        {
            nome: "Esportes",
            icone: "⚽",
            artigos: "12 notícias",
            link: "/categorias/esportes"
        },
        {
            nome: "Tecnologia",
            icone: "💻",
            artigos: "18 notícias",
            link: "/categorias"
        },
        {
            nome: "Educação",
            icone: "🎓",
            artigos: "15 notícias",
            link: "/categorias"
        },
        {
            nome: "Inovação",
            icone: "🚀",
            artigos: "9 notícias",
            link: "/categorias"
        }
    ];

    return (
        <>
            <Header />
            <main>
                <div className="container">
                    <div className="page-header">
                        <h1 className="page-title">Categorias de Notícias</h1>
                        <p className="page-subtitle">Navegue pelos tópicos de seu interesse</p>
                    </div>

                    <div className="categories-grid">
                        {categoriasList.map((cat, idx) => (
                            <Link key={idx} href={cat.link} className="category-card">
                                <span className="category-icon">{cat.icone}</span>
                                <h3 className="category-name">{cat.nome}</h3>
                                <p className="category-count">{cat.artigos}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
