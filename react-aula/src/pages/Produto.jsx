import { Link } from 'react-router-dom';
import CardProduto from '../components/CardProduto'
import '../styles/estilo.css';

/*
 * Em Produto.jsx, produtos é um array carregado como módulo. 
 * No cadastro, produtos.push(novoProduto) modifica esse mesmo 
 * array na memória. Ao navegar, Produto.jsx importa e lê o array 
 * já alterado. Isso não modifica o arquivo produtos.js no disco: 
 * ao recarregar a aplicação, o novo produto desaparece. Para 
 * mantê-lo, seria necessário salvar os dados, por exemplo, no 
 * localStorage ou em um backend. 
*/
import produtos from '../db/produtos'

export default function Produto() {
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
