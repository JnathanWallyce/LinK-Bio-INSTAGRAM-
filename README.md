# Jonathan Wallyce — Link na Bio

Página de link na bio inspirada na estrutura e acabamento visual da Nexus:
- Coluna estreita centralizada (`~500px` no desktop, margens de `16px` no celular)
- Fundo quase preto com textura fina de grade e brilho violeta no topo + alternância Dark/Light e PT/EN
- Hierarquia clara: **Perfil → Orçamento (WhatsApp) → 3 Banners de Serviços → 3 Links Numerados → Galeria Horizontal de Portfólio → Contato Final → Rodapé**

## Como abrir

Basta abrir o arquivo `index.html` diretamente no navegador (não precisa instalar nada).

## Como colocar suas informações reais

Edite apenas o arquivo `config.js`:
1. **`brand.avatarUrl`**: coloque sua foto em `assets/avatar.jpg` e preencha `"./assets/avatar.jpg"`.
2. **`brand.whatsappNumber`**: troque pelo seu número com DDI + DDD (ex: `"5511999999999"`).
3. **`brand.handle`**, **`brand.email`** e **`brand.socials`**: atualize com seu `@` e links reais.
4. **`offers[].imageUrl`** e **`portfolio[].imageUrl`**: coloque as artes dos seus serviços e projetos (OFT Group, A Liga dos Corretores, São João do Povo, etc.) em `assets/` e aponte o caminho.
