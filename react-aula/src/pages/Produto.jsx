import { useContext } from "react";
import { ProdutoContext } from "../context/ProdutoContext";

import { Link } from 'react-router-dom';
import CardProduto from '../components/CardProduto'
import '../styles/estilo.css';

export default function Produto() {
    const { produtos } = useContext(ProdutoContext);

    return (
        <>

            <h1>Página de Produto</h1>

            <div className="painel">
                {
                    produtos.map(produto => (
                        <Link
                            className="produto-link"
                            key={produto.id}
                            to={`/produtos/${produto.id}`}
                        >
                            <CardProduto
                                nome={produto.nome}
                                preco={produto.preco}
                                descricao={produto.descricao}
                                categoria={produto.categoria}
                                imagem={produto.imagem}
                            />
                        </Link>
                    ))
                }
            </div >
        </>
    );
}
