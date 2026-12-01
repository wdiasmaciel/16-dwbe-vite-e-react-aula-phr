import { BrowserRouter, Routes, Route, } from 'react-router-dom';
import ProdutoProvider from './context/ProdutoContext';
import Menu from './components/Menu';
import Home from './pages/Home';
import Produto from './pages/Produto';
import CadastroProduto from './pages/CadastroProduto';
import DetalhesProduto from './pages/DetalhesProduto';

function App() {


  return (
    <>
      <h1>Prática 16</h1>

      <ProdutoProvider>

        <BrowserRouter>

          <Menu />

          <Routes>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/produtos"
              element={<Produto />}
            />

            <Route
              path="/produtos/novo"
              element={<CadastroProduto />}
            />

            <Route
              path="/produtos/:id"
              element={<DetalhesProduto />}
            />

          </Routes>

        </BrowserRouter>

      </ProdutoProvider>
    </>
  )
}

export default App