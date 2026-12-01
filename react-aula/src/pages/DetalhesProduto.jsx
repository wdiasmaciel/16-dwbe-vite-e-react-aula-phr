import { useContext } from "react";
import { ProdutoContext } from "../context/ProdutoContext";

import { Link, useParams } from 'react-router-dom';

export default function DetalhesProduto() {
    const { produtos } = useContext(ProdutoContext);

    const { id } = useParams();
    
    const produto = produtos.find(item => item.id === Number(id));

    if (!produto) {
        return (
            <section>
                <h1>Produto não encontrado</h1>
                <Link to="/produtos">Voltar para os produtos</Link>
            </section>
        );
    }

    return (
        <main>
            <h1>{produto.nome}</h1>
            <img src={produto.imagem} alt={produto.nome} />
            <p>{produto.descricao}</p>
            <p>Categoria: {produto.categoria}</p>
            <p>Preço: R$ {Number(produto.preco).toFixed(2)}</p>
            <Link to="/produtos">Voltar para os produtos</Link>
        </main>
    );
}
