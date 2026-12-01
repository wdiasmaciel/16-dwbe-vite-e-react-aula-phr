import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

import { useNavigate } from "react-router-dom";
import "../styles/estilo.css";

export default function Login() {
    const { usuario, setUsuario } = useContext(AuthContext);
    const navigate = useNavigate();

    function entrar(event) {
        event.preventDefault();

        const dados = new FormData(event.currentTarget);
        setUsuario({
            nome: dados.get("nome").trim(),
            email: dados.get("email").trim(),
        });

        navigate("/pessoas");
    }

    function sair() {
        setUsuario(null);
    }

    if (usuario) {
        return (
            <main>
                <h1>Você está conectado</h1>
                <p>{usuario.nome} ({usuario.email})</p>
                <button className="formulario-produto-botao" type="button" onClick={sair}>
                    Sair
                </button>
            </main>
        );
    }

    return (
        <main>
            <h1>Página de Login</h1>

            <form className="formulario-produto" onSubmit={entrar}>
                <label>
                    Nome
                    <input name="nome" type="text" autoComplete="name" required />
                </label>

                <label>
                    E-mail
                    <input name="email" type="email" autoComplete="email" required />
                </label>

                <label>
                    Senha
                    <input name="senha" type="password" autoComplete="current-password" required />
                </label>

                <button className="formulario-produto-botao" type="submit">
                    Entrar
                </button>
            </form>
        </main>
    );
}