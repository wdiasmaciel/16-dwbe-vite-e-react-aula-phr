import { useContext } from "react";
import { PessoaContext } from "../context/PessoaContext";

export default function Pessoa() {
    const { pessoa } = useContext(PessoaContext);

    return (
        <main>
            <h1>Página de Pessoas</h1>
            {pessoa ? (
                <section>
                    <p>Nome: {pessoa.nome}</p>
                    <p>E-mail: {pessoa.email}</p>
                </section>
            ) : (
                <p>Nenhuma pessoa está logada.</p>
            )}
        </main>
    );
}