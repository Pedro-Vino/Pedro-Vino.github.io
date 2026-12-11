# pedro.dev

Portfólio estático de Pedro Vinicius do Nascimento Silva, desenvolvido em HTML, CSS e JavaScript sem dependências de build ou servidor. A interface combina a paleta violeta global e a identidade azul dedicada da seção Porto com uma camada Webcore/Dreamcore: janelas retrô, atalhos de desktop e barra de tarefas.

## Publicação no GitHub Pages

1. Abra as configurações do repositório no GitHub.
2. Em **Pages**, selecione a branch de publicação e a pasta raiz (`/`).
3. Salve. O GitHub Pages publicará o `index.html` diretamente.

O site usa caminhos relativos e âncoras na própria página, então funciona tanto em um domínio de usuário quanto em uma subpasta de repositório. Os estilos ficam em `styles.css`; Poppins é carregada do Google Fonts, com fonte sans-serif de sistema como alternativa caso o serviço esteja indisponível. As imagens dos projetos ficam em `assets/`. Os efeitos sonoros sintetizados via Web Audio começam desligados e só são ativados por escolha da pessoa visitante.

## Atualização de conteúdo

Formações, projetos e categorias de tecnologias ficam nos arrays `credentials`, `projects` e `stack` no fim de `index.html`. Para exibir links de projeto, informe URLs HTTP(S) válidas em `links.demo`, `links.github` ou `links.documentation`; links ausentes ou inválidos não geram botões.