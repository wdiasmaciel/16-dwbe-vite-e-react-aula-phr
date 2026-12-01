import { BrowserRouter, Routes, Route, } from 'react-router-dom';
import AuthProvider from './context/AuthContext';
import ProdutoProvider from './context/ProdutoContext';
import Menu from './components/Menu';
import Home from './pages/Home';
import Produto from './pages/Produto';
import CadastroProduto from './pages/CadastroProduto';
import DetalhesProduto from './pages/DetalhesProduto';
import Pessoa from './pages/Pessoa';
import Login from './pages/Login';

function App() {


  return (
    <>
      <h1>Prática 16</h1>

      <AuthProvider>
        <ProdutoProvider>
          <BrowserRouter>
            <Menu />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/produtos" element={<Produto />} />
              <Route path="/produtos/novo" element={<CadastroProduto />} />
              <Route path="/produtos/:id" element={<DetalhesProduto />} />
              <Route path="/pessoas" element={<Pessoa />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </BrowserRouter>
        </ProdutoProvider>
      </AuthProvider>
    </>
  )
}

export default App