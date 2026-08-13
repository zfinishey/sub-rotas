import Header from "../../components/header";
import Footer from "../../components/footer";

export default function EsportesPage() {
    const esportesNoticias = [
        {
            id: 1,
            titulo: "Time de Basquete do SESI garante classificação inédita para o torneio nacional",
            resumo: "Após vitória eletrizante na prorrogação, a equipe celebra vaga na competição nacional de basquete estudantil.",
            data: "13 de Agosto, 2026",
            autor: "Por Redação Esportes"
        },
        {
            id: 2,
            titulo: "Torneio Interclasses de Futebol começa na próxima segunda-feira",
            resumo: "Mais de 20 times disputarão a taça em jogos ao longo do mês. Confira a tabela completa e horários.",
            data: "11 de Agosto, 2026",
            autor: "Por Prof. Ricardo"
        },
        {
            id: 3,
            titulo: "Complexo Esportivo do SESI recebe melhorias na pista de atletismo",
            resumo: "Novos equipamentos de alta performance já estão disponíveis para treino dos atletas da instituição.",
            data: "09 de Agosto, 2026",
            autor: "Por Assessoria de Imprensa"
        }
    ];

    return (
        <>
            <Header />
            <main>
                <div className="container">
                    <div className="page-header">
                        <span className="hero-tag">⚽ Categoria Esportes</span>
                        <h1 className="page-title">Notícias de Esportes</h1>
                        <p className="page-subtitle">Acompanhe os torneios, campeonatos e conquistas dos atletas do SESI</p>
                    </div>

                    <div className="news-grid">
                        {esportesNoticias.map((item) => (
                            <article key={item.id} className="news-card">
                                <div>
                                    <span className="card-category">Esportes</span>
                                    <h3 className="card-title">{item.titulo}</h3>
                                    <p className="card-excerpt">{item.resumo}</p>
                                </div>
                                <div className="card-footer">
                                    <span>{item.autor}</span>
                                    <span>{item.data}</span>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}