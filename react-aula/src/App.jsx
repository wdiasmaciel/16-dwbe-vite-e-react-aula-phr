import './App.css'

const produtoContextCode = `import { createContext, useState } from "react";

export const ProdutoContext = createContext();

export function ProdutoProvider({ children }) {
  const [produtos, setProdutos] = useState([]);

  return (
    <ProdutoContext.Provider value={{ produtos, setProdutos }}>
      {children}
    </ProdutoContext.Provider>
  );
}`

const providerCode = `<ProdutoProvider>
  <BrowserRouter>
    <Routes>
      {/* rotas da aplicação */}
    </Routes>
  </BrowserRouter>
</ProdutoProvider>`

const useContextCode = `import { useContext } from "react";
import { ProdutoContext } from "../context/ProdutoContext";

function ListaProdutos() {
  const { produtos, setProdutos } = useContext(ProdutoContext);

  return (
    <ul>
      {produtos.map((produto) => (
        <li key={produto.id}>{produto.nome}</li>
      ))}
    </ul>
  );
}`

const authContextCode = `import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);

  return (
    <AuthContext.Provider value={{ usuario, setUsuario }}>
      {children}
    </AuthContext.Provider>
  );
}`

function CodeExample({ title, children }) {
  return (
    <div className="code-example">
      {title && <div className="code-title">{title}</div>}
      <pre><code>{children}</code></pre>
    </div>
  )
}

function ChapterLabel({ number, children }) {
  return (
    <div className="chapter-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  )
}

function App() {
  return (
    <div className="lesson">
      <header className="topbar">
        <a className="course-brand" href="#inicio">
          <span className="brand-icon" aria-hidden="true">{'{ }'}</span>
          <span>React essencial</span>
        </a>
        <span className="course-unit">FUNDAMENTOS · CAPÍTULO 13</span>
      </header>

      <main id="inicio">
        <section className="intro">
          <span className="intro-kicker"><span /> CONTEXTO E ESTADO</span>
          <h1>Context API<br /><span>e estado global</span></h1>
          <p>
            Como compartilhar informações entre componentes sem repassar
            propriedades manualmente por toda a árvore.
          </p>
          <a className="intro-link" href="#problema">
            Começar a leitura <span aria-hidden="true">↓</span>
          </a>
          <div className="intro-decoration" aria-hidden="true">
            <span className="decoration-orbit orbit-a" />
            <span className="decoration-orbit orbit-b" />
            <span className="decoration-center">{'{ }'}</span>
            <span className="decoration-node node-a" />
            <span className="decoration-node node-b" />
          </div>
        </section>

        <nav className="chapter-nav" aria-label="Navegação do capítulo">
          <a href="#problema">01 <span>Prop drilling</span></a>
          <a href="#context-api">02 <span>Context API</span></a>
          <a href="#criando-context">03 <span>Criando contexto</span></a>
          <a href="#use-context">04 <span>useContext</span></a>
          <a href="#auth-context">05 <span>AuthContext</span></a>
        </nav>

        <section className="lesson-section" id="problema">
          <ChapterLabel number="13.1">O problema do compartilhamento</ChapterLabel>
          <h2>Quando os dados precisam<br />atravessar a aplicação</h2>
          <p className="section-lead">
            Imagine que o menu, o cabeçalho e a página de produto precisam saber
            se o usuário está autenticado. Sem Context, a informação pode ter
            de ser passada de componente em componente.
          </p>
          <div className="prop-diagram" aria-label="App passa propriedades para Menu, Header e Produto">
            <div className="diagram-node root-node">App <small>usuario</small></div>
            <span className="diagram-line" aria-hidden="true" />
            <div className="diagram-node">Menu <small>recebe props</small></div>
            <span className="diagram-line" aria-hidden="true" />
            <div className="diagram-node">Header <small>repassa props</small></div>
            <span className="diagram-line" aria-hidden="true" />
            <div className="diagram-node final-node">Produto <small>usa usuario</small></div>
          </div>
          <aside className="callout">
            <span className="callout-mark" aria-hidden="true">!</span>
            <p>
              <strong>Prop drilling</strong> é o repasse de props por componentes
              intermediários que não precisam dos dados, apenas para que outro
              componente mais profundo possa utilizá-los.
            </p>
          </aside>
        </section>

        <section className="lesson-section" id="context-api">
          <ChapterLabel number="13.2">O que é Context API?</ChapterLabel>
          <h2>Um valor compartilhado<br />por uma árvore de componentes</h2>
          <p className="section-lead">
            A Context API permite que componentes consumidores acessem um valor
            fornecido por um ancestral comum, sem passar props manualmente em
            cada nível.
          </p>
          <div className="context-diagram">
            <div className="context-source">Context <span>valor compartilhado</span></div>
            <div className="context-branches" aria-hidden="true"><i /><i /><i /></div>
            <div className="context-consumers">
              <div>Header</div><div>Produtos</div><div>Footer</div>
            </div>
          </div>
          <p className="diagram-caption">
            O Provider disponibiliza o valor; os componentes descendentes que
            leem esse Context recebem o valor mais recente.
          </p>
        </section>

        <section className="lesson-section" id="criando-context">
          <ChapterLabel number="13.3">Criando um Context</ChapterLabel>
          <h2>Defina o contexto<br />e o seu Provider</h2>
          <p className="section-lead">
            O exemplo abaixo mantém uma lista de produtos em estado React e
            disponibiliza tanto os dados quanto a função para atualizá-los.
          </p>
          <CodeExample title="src/context/ProdutoContext.jsx">
            {produtoContextCode}
          </CodeExample>
          <div className="explanation-row">
            <div><strong>Context</strong><span>Identifica o dado compartilhado.</span></div>
            <div><strong>Provider</strong><span>Define o valor e a região que pode acessá-lo.</span></div>
            <div><strong>children</strong><span>Recebe os componentes envolvidos pelo Provider.</span></div>
          </div>
        </section>

        <section className="lesson-section" id="provider">
          <ChapterLabel number="13.4">Provider</ChapterLabel>
          <h2>Envolva os componentes<br />que precisam do contexto</h2>
          <p className="section-lead">
            Coloque o Provider acima dos consumidores na árvore. Neste exemplo,
            as rotas e seus componentes descendentes poderão acessar os
            produtos.
          </p>
          <CodeExample title="App.jsx">{providerCode}</CodeExample>
        </section>

        <section className="lesson-section" id="use-context">
          <ChapterLabel number="13.5">useContext</ChapterLabel>
          <h2>Leia o valor no componente<br />que precisa dele</h2>
          <p className="section-lead">
            O Hook <code>useContext</code> recebe o objeto Context e retorna o
            valor disponibilizado pelo Provider mais próximo acima do
            componente.
          </p>
          <CodeExample title="src/components/ListaProdutos.jsx">
            {useContextCode}
          </CodeExample>
        </section>

        <section className="lesson-section usage-section" id="quando-usar">
          <ChapterLabel number="13.6">Por que utilizar Context?</ChapterLabel>
          <h2>Compartilhe o que é realmente global</h2>
          <p className="section-lead">
            Context é útil quando muitos componentes em partes diferentes da
            árvore precisam consultar o mesmo dado.
          </p>
          <div className="use-cases">
            <div><span aria-hidden="true">01</span><strong>Usuário autenticado</strong></div>
            <div><span aria-hidden="true">02</span><strong>Tema e aparência</strong></div>
            <div><span aria-hidden="true">03</span><strong>Idioma</strong></div>
            <div><span aria-hidden="true">04</span><strong>Carrinho</strong></div>
            <div><span aria-hidden="true">05</span><strong>Preferências</strong></div>
            <div><span aria-hidden="true">06</span><strong>Configurações globais</strong></div>
          </div>
          <aside className="callout local-state">
            <span className="callout-mark" aria-hidden="true">↗</span>
            <p>
              <strong>Nem todo estado deve ir para o Context.</strong> Estados
              usados por apenas um componente ou por uma pequena parte da
              interface continuam sendo bons candidatos para estado local.
            </p>
          </aside>
        </section>

        <section className="lesson-section" id="auth-context">
          <ChapterLabel number="13.7">Context do usuário</ChapterLabel>
          <h2>Compartilhe o estado<br />de autenticação</h2>
          <p className="section-lead">
            Um AuthContext pode guardar o usuário atual e oferecer uma forma
            de atualizar esse estado. Componentes como Login, Menu e Área
            restrita podem consumi-lo.
          </p>
          <CodeExample title="src/context/AuthContext.jsx">
            {authContextCode}
          </CodeExample>
          <p className="security-note">
            Este padrão compartilha estado na interface; sozinho, não substitui
            autenticação e autorização implementadas com segurança no servidor.
          </p>
        </section>

        <section className="lesson-section integration-section" id="integrador">
          <ChapterLabel number="13.8">Projeto Integrador</ChapterLabel>
          <h2>Contextos organizam<br />dados compartilhados</h2>
          <p className="section-lead">
            Em um projeto, cada contexto pode atender os componentes que
            compartilham um mesmo tipo de informação.
          </p>
          <div className="integration-diagram">
            <div className="integration-row">
              <div className="integration-context">ProdutoContext</div>
              <span className="integration-connector" aria-hidden="true" />
              <div className="integration-consumers">
                <span>Lista</span><span>Cadastro</span><span>Edição</span>
              </div>
            </div>
            <div className="integration-row">
              <div className="integration-context auth-context">AuthContext</div>
              <span className="integration-connector" aria-hidden="true" />
              <div className="integration-consumers">
                <span>Login</span><span>Menu</span><span>Área restrita</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="lesson-footer">
        <span className="brand-icon" aria-hidden="true">{'{ }'}</span>
        <span>Capítulo 13 · Context API e Estado Global</span>
        <a href="#inicio">Voltar ao início ↑</a>
      </footer>
    </div>
  )
}

export default App
