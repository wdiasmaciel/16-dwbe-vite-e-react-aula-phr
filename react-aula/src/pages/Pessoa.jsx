import { useContext } from "react";
import { PessoaContext } from "../context/PessoaContext";

import { Link } from 'react-router-dom';
import '../styles/estilo.css';

export default function Pessoa() {
    const { pessoa, setPessoa } = useContext(PessoaContext);

    return (
        <>
            <h1>Página de Pessoas</h1>

            <div className="painel">
                {pessoas.map(pessoa => (
                    <article className="card-pessoa" key={pessoa.id}>
                        <h2>{pessoa.nome}</h2>
                        <p>{pessoa.email}</p>
                        <Link
                            to={`/edicao/${pessoa.id}/${encodeURIComponent(pessoa.nome)}/${encodeURIComponent(pessoa.email)}`}
                        >
                            Editar
                        </Link>
                    </article>
                ))}
            </div>
        </>
    );
}