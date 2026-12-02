# Família Zanatta · Carta de Vinhos & Drinks: o que editar

Site estático (HTML + CSS + JS puro, sem build). Abra `index.html` por um servidor
(`python -m http.server`) ou publique a pasta inteira em qualquer hospedagem.

## Onde mexer
- **Tudo da carta** (nomes, descrições, ingredientes, teor, preços, vinhos): `js/data.js`
- Cores e fontes: `css/estilo.css` (variáveis no topo). Fontes Cinzel e Cormorant Garamond já estão em `fonts/`.
- Logo: `img/logo.webp` / `img/logo.png` (recorte com fundo transparente da logo enviada).

## Textos e valores que EU INVENTEI (trocar pelos reais)
- Todos os **preços** de drinks, destilados e vinhos.
- Nomes dos drinks autorais (Azul Zanatta, Tropical Zanatta, Jardim de Frutas), receitas, ingredientes e **teor alcoólico**.
- Os drinks das fotos foram identificados só pela aparência: confirme que a taça vermelha é mesmo Cosmopolitan.
- **Vinhos**: rótulos, uvas, regiões e harmonizações são exemplos. Troque as harmonizações pelos pratos da casa.
- Categoria extra **"Destilados & Cervejas"** (Johnnie Walker, Old Parr, Jack Daniel's, Licor 43, Ballena, Heineken) criada porque vieram fotos de garrafas. A Coca-Cola ficou em "Sem Álcool".
- "Caipirinha Sem Álcool" e "Piña Colada Virgem" reutilizam a foto da versão alcoólica.
- Aviso legal de bebida alcoólica no rodapé (editar em `index.html`).

## Fotos: situação atual
- Fotos recortadas (sem fundo) dos arquivos enviados, em `drinks/<pasta>/01.webp` e `poster.webp`.
- **São imagens de banco/e-commerce, de resolução baixa (~500–1000 px), e algumas têm marca d'água** (pngtree, pngfree, Fine Art America). Para uso comercial, substitua por fotos próprias ou licenciadas.
- Como cada item tem **uma foto só**, o **360° é SIMULADO**: a foto é enrolada num cilindro e girada em 36 quadros (`drinks/<pasta>/01.webp … 36.webp`). Rótulos e líquido dão a volta; a guarnição (laranja, guarda-chuva, hortelã, canudo) gira como uma peça plana; **o verso é sintetizado** (liso, sem rótulo real). Serve bem para demonstração; para a versão final, o ideal é fotografar de verdade.
- "Piña Colada Virgem" e "Caipirinha Sem Álcool" compartilham a pasta da versão com álcool.

## Como trocar por um 360° de verdade
1. Fotografe o drink/garrafa em prato giratório: **24 a 36 fotos** a intervalos iguais, mesma câmera, luz e enquadramento.
2. Recorte o fundo e exporte em **720×900 px, WebP com transparência**, nomeadas `01.webp`, `02.webp`… (com zeros à esquerda).
3. Coloque em `drinks/<pasta>/` (substituindo as simuladas) e mantenha `poster.webp` (480×600) para o card.
4. Em `js/data.js`, ajuste `frames` para o número de fotos.
As fotos do 360° só são baixadas quando a pessoa abre o drink (cerca de 0,7 MB por item). Verificado: 0 quadros baixados antes de abrir, 36 depois; giro automático, arrastar, pinça, toque duplo e voltar funcionam. (Alternativa com modelo `.glb` não foi implementada.)

## Pendências
- `og:image` absoluta (precisa da URL final do site) para o preview no WhatsApp.
- Telefone/endereço/Instagram do restaurante (não foram pedidos; não aparecem no site).
- Publicação (GitHub/Vercel) ainda não feita. Gerar o QR Code da mesa com a URL final.
