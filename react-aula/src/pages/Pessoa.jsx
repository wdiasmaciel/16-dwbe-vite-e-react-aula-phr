import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Pessoa() {
    const { usuario } = useContext(AuthContext);

    return (
        <main>
            <h1>Página de Pessoas</h1>
            {usuario ? (
                <section>
                    <p>Nome: {usuario.nome}</p>
                    <p>E-mail: {usuario.email}</p>
                </section>
            ) : (
                <p>Nenhuma pessoa está logada.</p>
            )}
        </main>
    );
}