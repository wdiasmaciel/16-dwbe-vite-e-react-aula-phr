# 16-dwbe-vite-e-react-aula-phr

Material:

https://app.notion.com/p/Cap-tulo-13-Context-API-e-Estado-Global-3d844ced362580e697b6ee1dbbb3b621

---

## Comandos

```bash
sudo apt update
```

```bash
sudo apt install -y nodejs
```

```bash
node -v
```

```bash
npm install -g npm@11.19.0
```

```bash
npm -v
```

```bash
npm create vite@latest
```

Ao apresentar a mensagem abaixo, pressione a tecla `y`:

```text
Need to install the following packages:
create-vite@9.3.4
Ok to proceed? (y) 
```

Em seguida, informe o nome do projeto. Exemplo:

```text
react-aula
```

Depois, selecione o framework:

```text 
React
```

Na sequência, selecione a linguagem de programação:

```text
JavaScript
```

Na pergunta seguinte, selecione o linter:

```text
ESLint
```

Na pergunta seguinte, selecione `NO`:

```text
 Add Vite DevTools?
│  ● No
```

Na pergunta abaixo, pressione a tecla `<ENTER>`, confirmando o `Yes` para a instalação:

```text
◆  Install with npm and start now?
│  ● Yes / ○ No
```

Depois da instalação, entre na pasta do projeto:

```bash
cd react-aula
```

Instale o React Router:
 
 ```text
 npm install react-router-dom
 ```

```bash
npm install
```

```bash
npm run dev
```

```bash
git add . && git commit -m "Exemplo" && git push
```

---

# Exercícios 

1. Explique o problema chamado prop drilling.
2. Crie um `ThemeContext`.
3. Utilize Context para controlar um modo claro/escuro.
4. Crie um `CarrinhoContext`.
5. Adicione produtos ao carrinho utilizando Context.
6. Exiba a quantidade de produtos no carrinho no Header.

