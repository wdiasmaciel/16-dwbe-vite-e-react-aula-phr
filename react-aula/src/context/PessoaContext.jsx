import { createContext, useState } from "react";

export const PessoaContext = createContext();

export default function PessoaProvider({ children }) {
    const [pessoa, setPessoa] = useState(null);

    return (
        <PessoaContext.Provider value={{ pessoa, setPessoa }}>
            {children}
        </PessoaContext.Provider>
    );
}
