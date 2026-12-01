import '../styles/estilo.css';

export default function CardProduto({ nome, preco, descricao, categoria, imagem }) {
    return (
        <article className="card">
            <img
                className="card-imagem"
                src={imagem}
                alt={nome}
            />

            <div className="card-conteudo">
                <span className="card-etiqueta">{categoria}</span>
                <h3>{nome}</h3>
                <p className="card-texto">{descricao}</p>
                <strong className="card-valor">
                    R$ {Number(preco).toFixed(2)}
                </strong>
            </div>
        </article>
    );
}
