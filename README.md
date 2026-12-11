# pedro.dev

Portfólio estático de Pedro Vinicius do Nascimento Silva, feito com HTML, CSS e JavaScript sem dependências de build ou servidor. A experiência combina uma identidade Dreamcore/Webcore com janelas inspiradas em sistemas clássicos, mantendo o conteúdo responsivo e acessível.

## Publicação no GitHub Pages

1. Abra as configurações do repositório no GitHub.
2. Em **Pages**, selecione a branch de publicação e a pasta raiz (`/`).
3. Salve. O GitHub Pages publicará o `index.html` diretamente.

Os estilos e scripts são locais, as navegações usam âncoras da página e os caminhos são relativos para funcionar também em subpastas de repositório. Não há backend, rotas de servidor nem imagens externas necessárias; Poppins e VT323 são carregadas do Google Fonts com fontes de sistema como alternativa.

## Atualização de conteúdo

As formações, projetos e tecnologias ficam no HTML em `index.html`. Os botões de projeto só são apresentados para URLs preenchidas. Os efeitos sonoros usam Web Audio API, começam desligados e podem ser ativados pelo controle SFX no topo ou na barra inferior.