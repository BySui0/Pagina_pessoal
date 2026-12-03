# Sui • Perfil
 
Página de perfil pessoal com minhas redes sociais, uma música em destaque e um easter egg escondido. Projeto de **Web Code**.
https://bysui0.github.io/Pagina_pessoal/
 
## Funcionalidades
 
- Banner, foto de perfil, nome, @usuário e bio
- Cartão de música com player do Spotify embutido (botão **Player**) e link para abrir no Spotify
- Cards de links: Instagram, Spotify, Steam e TikTok
- Foto de perfil interativa: inclina em 3D seguindo o mouse e gira ao clicar
- **Easter egg:** clique 5 vezes na foto de perfil
- Layout responsivo (desktop e celular)
- Rodapé com o ano atualizado automaticamente
 
## Tal do Secret
 
Clique 5 vezes na foto de perfil:
 
- o tema muda de azul para roxo
- o banner e a capa da música trocam de imagem, com efeito de fade
- aparece um aviso na parte de baixo da tela
 
Clicando mais 5 vezes, tudo volta ao normal.
 
## Estrutura
 
```
.
├── index.html          # Estrutura da página
├── README.md
└── scr/
    ├── style.css       # Visual, tema secreto e responsividade
    ├── script.js       # Interações (JavaScript)
    └── imagens/        # Banner, foto de perfil, capa da música, favicon
        └── icons/      # Ícones das redes (Instagram, Spotify, Steam, TikTok)
```
 
## Onde o JavaScript é usado
 
O JavaScript fica em `scr/script.js`, carregado no final do `index.html`:
 
```html
<script src="scr/script.js"></script>
```
 
Ele cuida de:
 
1. **Ano do rodapé:** preenche o ano atual automaticamente.
2. **Foto de perfil:** efeito de inclinação com o mouse, giro ao clicar e contador de cliques.
3. **Easter egg:** liga e desliga a classe `theme-secret` (que muda as cores via CSS), troca o banner e a capa da música e mostra o aviso.
4. **Player do Spotify:** o `iframe` só é criado quando o botão **Player** é clicado pela primeira vez.
 
## Como personalizar
 
- **Música:** troque o ID da faixa no link do botão e no `data-embed` do player, no `index.html`.
- **Links:** edite ou copie um bloco `<a class="card">` dentro de `#links`.
- **Imagens do easter egg:** altere os atributos `data-secret` do banner (`#bannerImg`) e da capa (`#musicCover`).
- **Cores:** mude as variáveis no início do `style.css` (`:root` e `:root.theme-secret`).
 
## Autor
 
**Enzo Henrique Brito do Nascimento**: [@BySui0](https://github.com/BySui0)
 
Projeto Web Code, Prof. Alan Carlos da Silva Martins
