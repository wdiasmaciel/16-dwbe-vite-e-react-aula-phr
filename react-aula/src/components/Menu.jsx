import { useContext } from 'react';
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext';
import '../App.css'

export default function Menu() {
    const { usuario } = useContext(AuthContext);

    return (

        <nav>
            {usuario && (
                <span className="usuario-logado">
                    Pessoa logada: {usuario.nome}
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
