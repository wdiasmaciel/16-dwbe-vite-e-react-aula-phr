import { useContext } from "react";
import { PessoaContext } from "../context/PessoaContext";

export default function Login() {
    const { pessoa, setPessoa } = useContext(PessoaContext);

    return (
        <h1>Página de Login</h1>
    );
}