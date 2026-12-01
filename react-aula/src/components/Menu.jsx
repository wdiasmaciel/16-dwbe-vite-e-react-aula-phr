import { useContext } from 'react';
import { Link } from 'react-router-dom'
import { PessoaContext } from '../context/PessoaContext';
import '../App.css'

export default function Menu() {
    const { pessoa } = useContext(PessoaContext);

    return (

        <nav>
            {pessoa && (
                <span className="usuario-logado">
                    Pessoa logada: {pessoa.nome}
                </span>
            )}

            <Link className='botao' to="/">
                Início
            </Link>

            <Link className='botao' to="/produtos">
                Produtos
            </Link>

            <Link className='botao' to="/produtos/novo">
                Novo Produto
            </Link>

            <Link className='botao' to="/pessoas">
                Pessoa
            </Link>

            <Link className='botao' to="/login">
                Login
            </Link>

        </nav>

    );

}
