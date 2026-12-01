import { useContext } from "react";
import { ProdutoContext } from "../context/ProdutoContext";

import { useNavigate } from 'react-router-dom';
import '../styles/estilo.css';

export default function CadastroProduto() {
    const { produtos, setProdutos } = useContext(ProdutoContext);

    const navigate = useNavigate();

    function cadastrarProduto(event) {
        event.preventDefault();

        const dados = new FormData(event.currentTarget);
        const novoProduto = {
            id: Math.max(0, ...produtos.map(produto => produto.id)) + 1,
            nome: dados.get('nome').trim(),
            preco: Number(dados.get('preco')),
            descricao: dados.get('descricao').trim(),
            categoria: dados.get('categoria').trim(),
            imagem: dados.get('imagem').trim()
        };

        /* Gerar imagens aleatórias:
         * Math.random() retorna um número entre 0 e 1. 
         * O método .toString(36) o representa na base 36,
         * usando dígitos e letras, para formar um seed textual.
         * Essa representação começa com "0." e o  .slice(2) remove 
         * esses dois caracteres iniciais. Assim, o URL recebe 
         * só o seed, por exemplo: 
         * https://picsum.photos/seed/abc123/400/300.
         * O 36 indica a base numérica, não o tamanho do texto.
         * O 2 indica de qual posição começar o recorte.
        */
        novoProduto.imagem = `https://picsum.photos/seed/${Math.random().toString(36).slice(2)}/400/300`;

        setProdutos(produtosAtuais => [novoProduto, ...produtosAtuais ]);

        // Voltar para a página de produtos:
        navigate('/produtos');
    }

    return (
        <main>
            <h1>Cadastrar produto</h1>

            <form className="formulario-produto" onSubmit={cadastrarProduto}>
                <label>
                    Nome
                    <input name="nome" type="text" required />
                </label>

                <label>
                    Preço
                    <input name="preco" type="number" min="0.01" step="0.01" required />
                </label>

                <label>
                    Descrição
                    <textarea name="descricao" required />
                </label>

                <label>
                    Categoria
                    <input name="categoria" type="text" required />
                </label>

                <label>
                    URL da imagem
                    <input name="imagem" type="text" required />
                </label>

                <button className="formulario-produto-botao" type="submit">
                    Cadastrar produto
                </button>
            </form>
        </main>
    );
}
