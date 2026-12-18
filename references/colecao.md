# Coleção 01 · Formas em movimento

Abre assets/estudio/colecao/index.html diretamente. Não exige internet ou instalação. Mostra as composições ao utilizador quando a preferência não estiver clara. Escolhe uma linguagem visual por secção. Evita juntar todos os movimentos da galeria num produto em uso.

## Tipografia

Answerme Ponto usa pontos separados sobre uma grelha. Serve para inscrições curtas, estados e números de campanha. Answerme Bloco usa segmentos contínuos para títulos, etiquetas e placares. São desenhos próprios com uma só caixa visual. Letras minúsculas partilham a forma das maiúsculas. Há números, pontuação e caracteres portugueses pré-compostos. Normaliza o texto em NFC e mantém uma fonte alternativa para outros símbolos. Testa “Ação”, “Cobrança” e “35.000 Kz”. Começa entre 28 e 44 px e usa Inter nos parágrafos, campos e tabelas.

Os TTF em fontes/ servem para instalação local. Na web usa WOFF2 com font-display swap e peso 400. Para rever o desenho, edita as matrizes em scripts/fontes.py e gera os ficheiros numa cópia da skill com Python, FontTools e Brotli. Não regeneres a instalação global ao trabalhar numa aplicação.

## Formas e cartões

| SVG | Ideia | Movimento | Uso |
|---|---|---|---|
| fita | 56 linhas em transição lilás | Ondulação lenta em 11 s | Destaque lateral de uma landing |
| pulso | Grelha de sinais | Atraso pela distância ao centro em 4,4 s | Disponibilidade do assistente |
| voz | Barras coral e damasco | Escalas por fase em 3,3 s | Mensagem de voz |
| camadas | Inventário empilhado | Flutuação desfasada em 5,2 s | Stock confirmado |
| curva | Área e traço progressivo | Percurso de 7,9 s | Tendência comercial |
| rota | Avião e linha tracejada | Deslocamento de 6,1 s | Estado de envio |
| orbita | Seis elipses e três satélites | Rotação de 24 s | Canais ligados |

As ilustrações exportadas em svg/ são estáticas e editáveis. Para fundos claros testa contraste. Os exemplos ilustram estados fictícios. Na aplicação substitui a curva por dados reais com resumo textual e desenha uma vez. Em áudio real liga o progresso ao leitor. Só indica entrega, stock ou disponibilidade após confirmação do serviço.

## Reutilizar o movimento

Em formas.js ficam os vetores. Em movimento.js, motion recebe o elemento .art com o SVG dentro e o identificador da forma. Devolve a função que desenha uma fase em radianos. Extrai apenas as funções necessárias, incluindo f, e as regras de transformação de colecao.css. Para reiniciar um ciclo sem salto, varia a fase de 0 a 2π. Os cartões completos estão em index.html. Ao adaptar para componentes, limita os seletores ao elemento, usa identificadores SVG únicos, desconecta observadores e cancela a animação ao desmontar. Não importes a página inteira no frontend.

A galeria utiliza Anime.js 5.1.0 do arquivo fornecido. As técnicas de propagação em grelha, traçado SVG, gráficos e ciclos contínuos foram reinterpretadas para os fluxos da Answerme. O motor de terceiros está em vendor/anime.umd.min.js. Conserva o aviso do ficheiro e vendor/LICENSE.md ao redistribuir. A Inter mantém Inter-LICENSE.txt. As fontes Ponto e Bloco são independentes da Inter.

Testa o controlo global, a pausa individual, os três ritmos e prefers-reduced-motion. Fora do ecrã, interrompe a atualização. A preferência de movimento reduzido mostra uma composição legível e estática. Uma ação de negócio deve funcionar mesmo sem animações.
Com movimento reduzido, o botão Ver animações permite iniciar a prévia apenas nesta visita. Não alteres a preferência do dispositivo.
