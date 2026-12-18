# Interface e movimento

## Projetar para o produto

Define uma ação principal por ecrã, desenha primeiro o percurso real e verifica o conteúdo nos tamanhos mais difíceis. Usa a identidade aprovada em botões, links, campos, estados e ilustrações. Prepara carregamento, vazio, falha, limite atingido, permissão insuficiente e sucesso conforme o fluxo. Mantém títulos e ações legíveis com zoom, nomes longos e teclado móvel.

## Movimento

- Para uma landing com o estilo da Answerme, cria revelação progressiva por IntersectionObserver com opacidade e deslocamento vertical de 12 a 20 px, 700 a 950 ms e atraso entre elementos de 80 a 120 ms. Mostra o primeiro ecrã imediatamente e mantém o conteúdo visível quando JavaScript falhar. Evita repetir a entrada a cada movimento de scroll.
- Para o contorno luminoso usa uma camada de gradiente cónico com máscara, raio herdado e rotação lenta de 9 a 14 segundos. Isola o brilho fora do texto. Mantém foco e contraste estáveis.
- Na demo de chat inicia o diálogo quando estiver visível. Alterna cliente, indicador de escrita e resposta. Dá tempo para ler conforme a extensão, por exemplo 2 a 7 segundos, conserva o último turno antes de reiniciar e oferece pausa e repetição. Uma ação manual interrompe a sequência. Cancela temporizadores ao sair da página ou trocar de cenário. Evita anunciar em loop o texto aos leitores de ecrã.
- Com prefers-reduced-motion usa conteúdo estático legível e controlos manuais. Para painéis operacionais usa transições curtas e discretas. Testa menus fixos com blur, âncoras com scroll-margin, navegação por teclado, fecho por Escape e devolução de foco.

## Aplicação na Answerme

A landing é HTML, CSS e JavaScript independentes. Preserva hero preto com luz lilás, balão e envio em SVG, horizonte curvo e botão de demonstração na área preta. Mantém três destaques de IA, catálogo e funil com bordas luminosas, seguidos de ferramentas compactas. A prévia termina num desvanecimento. Explica benefício e público antes dos planos. Mantém contacto abaixo dos preços e suporte no final. Sem número confirmado, deixa escolher o destinatário. Usa setas e ícones SVG em vez de caracteres que aparecem como emoji.

No cliente Next.js, mantém tema claro e escuro, logótipo de chat, avatares SVG diversos e componentes partilhados. No admin usa sempre preto #101010, barra #171717, cartões #1D1E1E, borda #343535, texto #FAFAFA, secundário #BCBCBC e lilás #B5AAFF apenas para realces. Isola os estilos em .admin e preserva a preferência do cliente. Verifica menu lateral, tabela condensada, gráficos e formulários nos dois extremos de largura.
