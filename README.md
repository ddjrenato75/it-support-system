# IT Support — Sistema de Gestão de Ativos de TI

Sistema web de gestão de ativos de TI usando HTML, CSS, JavaScript e Firebase.

## Tecnologias

- HTML, CSS e JavaScript puro
- Firebase Authentication (login com email e password)
- Firestore Database (armazenamento de utilizadores, portáteis e manutenções)
- Sidebar administrativa e CRUD completo
- Navegação cruzada entre utilizadores, computadores e manutenções

## Estrutura do projeto

- `index.html` — página de login
- `pages/dashboard.html` — painel principal
- `pages/utilizadores.html` — gestão de utilizadores
- `pages/portateis.html` — gestão de portáteis
- `pages/manutencoes.html` — gestão de manutenções
- `css/style.css` — estilos
- `js/firebase-config.js` — configuração Firebase
- `js/utils.js` — helpers, toasts e funções de formulário
- `js/sidebar.js` — menu lateral e logout

## Publicar no GitHub Pages

Para usar o site diretamente no GitHub em vez de correr localmente, publique o projeto no GitHub Pages:

1. Crie um repositório no GitHub.
2. Inicialize o repositório localmente e faça commit:

```bash
git init
git add .
git commit -m "Sistema IT Support Firebase"
```

3. Conecte ao repositório remoto:

```bash
git remote add origin https://github.com/SEU_USUARIO/NOME_REPO.git
git branch -M main
git push -u origin main
```

4. No GitHub, vá ao repositório > Settings > Pages.
5. Em `Source`, selecione a branch `main` e a pasta `/ (root)`.
6. Clique em `Save`.
7. O site ficará disponível em `https://SEU_USUARIO.github.io/NOME_REPO/`.

## Ajuste obrigatório do Firebase

Edite `js/firebase-config.js` com a sua configuração Firebase:

```js
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```

## Uso no GitHub Pages

- Abra `https://SEU_USUARIO.github.io/NOME_REPO/` no navegador.
- Faça login com utilizador Firebase existente.
- Navegue para o dashboard e use os CRUDs de utilizadores, portáteis e manutenções.

## Observações

- O Firebase Auth e o Firestore funcionam normalmente no GitHub Pages.
- O `index.html` deve estar na raiz do repositório, e as páginas secundárias em `pages/`.
- Se usar `'docs/'` como pasta do Pages, as URLs podem mudar e deverá ajustar os caminhos relativos.
