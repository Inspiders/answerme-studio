# Tipografia e dimensões

## Escolha de fonte

Mostra as opções com o mesmo texto real. Para um produto de atendimento, compara uma sem serifa de interface como Inter com uma opção do sistema. Para uma marca editorial, testa Georgia ou outra serifada nos títulos. Usa uma família para todo o produto ou duas com papéis definidos. Reserva o desenho personalizado da assinatura para a marca. Verifica ã, õ, ç, acentos, 0/O, 1/l, preços como 35.000 Kz e nomes longos. Usa algarismos tabulares em métricas e preços comparáveis.

Guarda ficheiros WOFF2 com a respetiva licença em marca/tipografia. Para a web publica só as variantes usadas. Em fontes variáveis declara o intervalo real de pesos e font-display swap. Define fallback compatível e verifica a largura após document.fonts.ready. A Inter latina incluída no laboratório tem licença ao lado do ficheiro. Confirma cobertura antes de usar noutros idiomas.

## Escala inicial compacta

Valores de partida em px para a prévia com base de 16 px. Implementa texto em rem. Mantém o tamanho definido pelo navegador. Ajusta à largura disponível e às preferências expressas.

| Papel | Telemóvel | Computador | Peso e altura de linha |
|---|---:|---:|---|
| Título principal da landing | 32–40 | 44–56 | 650–720 / 1,06 |
| Título de secção | 24–28 | 28–36 | 600–700 / 1,15 |
| Página de aplicação | 20–22 | 22–26 | 600–650 / 1,2 |
| Título de cartão | 16 | 16–18 | 600 / 1,3 |
| Texto corrido | 15–16 | 15–16 | 400–450 / 1,5 |
| Navegação e tabelas | 14 | 13–14 | 450–550 / 1,4 |
| Data e legenda | 12–13 | 12–13 | 450–500 / 1,4 |
| Campo móvel | 16 | 14–16 | 400 / 1,4 |

Para a landing experimenta clamp(2rem, 1.4rem + 2.8vw, 3.5rem). Começa com tracking de -0,035em nos títulos e normal no corpo. Verifica colisões entre letras, quebras e acentos. Limita linhas de parágrafo a cerca de 55–68 caracteres. Não forces quebras de desktop no telemóvel.

## Dimensões que trabalham juntas

- Usa uma grelha de 4 px. Espaços internos de 8–12 px, cartões de 16–20 px, distância de 12–18 px entre cartões e 40–64 px entre secções públicas. Num painel começa com 20–28 px de margem externa e 14–16 px em ecrãs estreitos.
- Testa cabeçalho de 56–64 px, logótipo horizontal de 104–128 px, menu lateral de 196–220 px, ícones de 16–20 px e avatares de 28–36 px. No telemóvel usa áreas de toque confortáveis de cerca de 44 px mesmo com ícones pequenos.
- Botão normal de 36–40 px no computador, principal de 40–44 px. Usa raios de 8–12 px em controlos e 12–16 px em superfícies. Reduz primeiro os espaços redundantes. Não diminuas o corpo de texto para caberem mais cartões.
- Começa com largura útil de 1080–1200 px no site. Usa a largura disponível no painel. Quando a coluna perde legibilidade, muda o número de colunas, preserva a ação principal e leva as colunas secundárias para detalhes acessíveis.
- Verifica 320, 390, 768, 1024, 1366 e 1440 px, zoom de 200%, navegação por teclado e texto ampliado. Em 1366 × 768 o título, explicação e ação principal devem estar acessíveis sem um vazio excessivo. No painel mostra logo dados úteis. Em 390 px confirma que a barra fixa não cobre controlos.
