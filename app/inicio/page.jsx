import Header from "../components/header";
import Footer from "../components/footer";
import Link from "next/link";

export default function Inicio() {
    const noticias = [
        {
            id: 1,
            categoria: "Esportes",
            titulo: "Atletas do SESI garantem vaga nas finais do Campeonato Estudantil",
            resumo: "Com alto desempenho e dedicação, os alunos se destacaram em diversas modalidades esportivas e buscam o título estadual.",
            data: "13 de Agosto, 2026",
            tempoLeitura: "3 min de leitura"
        },
        {
            id: 2,
            categoria: "Tecnologia",
            titulo: "SENAI lança novo laboratório de Inteligência Artificial e Robótica",
            resumo: "Espaço inovador visa capacitar alunos para as exigências da Indústria 4.0 com equipamentos de última geração.",
            data: "12 de Agosto, 2026",
            tempoLeitura: "5 min de leitura"
        },
        {
            id: 3,
            categoria: "Educação",
            titulo: "Inscrições abertas para novos cursos técnicos e profissionalizantes",
            resumo: "Confira as vagas disponíveis para os cursos do próximo semestre com certificação reconhecida no mercado.",
            data: "10 de Agosto, 2026",
            tempoLeitura: "4 min de leitura"
        }
    ];

    return (
        <>
            <Header />
            <main>
                <div className="container">
                    {/* Hero Section */}
                    <div className="hero-card">
                        <span className="hero-tag">🔥 Destaque Principal</span>
                        <h1 className="hero-title">
                            Inovação na Educação: Como o SESI está transformando a aprendizagem técnica
                        </h1>
                        <p className="hero-desc">
                            Metodologias ativas e integração com tecnologia de ponta preparam estudantes para os desafios do futuro do trabalho.
                        </p>
                        <div className="hero-meta">
                            <span>📅 13 de Agosto, 2026</span>
                            <span>⏱️ 6 min de leitura</span>
                        </div>
                    </div>

                    {/* Latest News Grid */}
                    <section>
                        <div className="page-header">
                            <h2 className="page-title">Últimas Notícias</h2>
                            <p className="page-subtitle">Acompanhe as novidades mais recentes do nosso portal</p>
                        </div>

                        <div className="news-grid">
                            {noticias.map((item) => (
                                <article key={item.id} className="news-card">
                                    <div>
                                        <span className="card-category">{item.categoria}</span>
                                        <h3 className="card-title">{item.titulo}</h3>
                                        <p className="card-excerpt">{item.resumo}</p>
                                    </div>
                                    <div className="card-footer">
                                        <span>{item.data}</span>
                                        <Link href="/categorias/esportes" className="read-more">
                                            Ler mais →
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
            <Footer />
        </>
    );
}
