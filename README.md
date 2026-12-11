# pedro.dev

Portfólio estático de Pedro Vinicius do Nascimento Silva, desenvolvido em HTML, CSS e JavaScript sem dependências de build ou servidor. A interface combina uma linguagem editorial inspirada em caderno de laboratório com a identidade azul da seção Porto.

## Publicação no GitHub Pages

1. Abra as configurações do repositório no GitHub.
2. Em **Pages**, selecione a branch de publicação e a pasta raiz (`/`).
3. Salve. O GitHub Pages publicará o `index.html` diretamente.

O site usa caminhos relativos e âncoras na própria página, então funciona tanto em um domínio de usuário quanto em uma subpasta de repositório. Os estilos ficam em `styles.css`; Newsreader e Poppins são carregadas do Google Fonts, com fontes de sistema como alternativa caso o serviço esteja indisponível.

## Atualização de conteúdo

Formações, projetos e categorias de tecnologias ficam nos arrays `credentials`, `projects` e `stack` no fim de `index.html`. Para exibir links de projeto, informe URLs HTTP(S) válidas em `links.demo`, `links.github` ou `links.documentation`; links ausentes ou inválidos não geram botões.