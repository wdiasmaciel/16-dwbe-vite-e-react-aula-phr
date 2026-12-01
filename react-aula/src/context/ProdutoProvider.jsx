import { useState } from 'react'
import { ProdutoContext } from './ProdutoContext.jsx'

export function ProdutoProvider({ children }) {
  const [produtos, setProdutos] = useState([])

  return (
    <ProdutoContext.Provider value={{ produtos, setProdutos }}>
      {children}
    </ProdutoContext.Provider>
  )
}
