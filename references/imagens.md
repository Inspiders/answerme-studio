# Direção de arte, imagens e gradientes

## Organizar os ficheiros

Usa a pasta de marca como origem e a pasta pública de cada aplicação para as exportações necessárias. Mantém os caminhos relativos quando a entrega for HTML offline.

| Pasta | Conteúdo |
|---|---|
| marca/logo/originais e exportados | Vetores editáveis, assinaturas, símbolo e versões monocromáticas |
| marca/icones | Favicon, app icons e símbolos de interface |
| marca/imagens/originais | Fotografia de origem autorizada sem alterações |
| marca/imagens/web | Derivados otimizados por uso, proporção e largura |
| marca/ilustracoes | SVG de apoio e elementos decorativos separados |
| marca/capturas | Ecrãs verificados em desktop e telemóvel com dados fictícios |
| marca/imagens/fontes.csv | Ficheiro, origem, autor, licença, restrições, uso e texto alternativo |
| marca/movimento | Tempos, curvas, estados, gatilhos e alternativa sem movimento |

Nomeia por contexto e uso, por exemplo atendimento-equipa-hero-1440.webp. Distingue fotos do produto, fotos de clientes e capturas ilustrativas. Em projetos reais mantém ficheiros privados fora da pasta pública. Verifica direitos de uso, nomes, metadados pessoais, rostos, números, moradas e dados comerciais antes de distribuir.

## Selecionar e preparar

Escolhe o ponto focal antes de cortar. Uma imagem de capa pode usar 16:9 ou 3:2, uma fotografia de produto 4:3 ou 1:1 e um avatar 1:1. Usa object-fit cover e object-position para fotografias. Usa contain para a assinatura e para capturas em que todos os controlos precisam de ficar legíveis. Se o recorte móvel retirar o assunto, cria uma variante com picture.

Dimensiona pelos tamanhos medidos. Por exemplo 480, 960 e 1440 px para capa e 320 e 640 px para cartões quando o original permitir. Evita ampliar uma imagem pequena. Exporta WebP ou AVIF com fallback apropriado, SVG para vetores e PNG quando a nitidez ou transparência o exigir. Define width e height, srcset e sizes coerentes. Carrega imediatamente a imagem principal. Adia as imagens fora do primeiro ecrã. Não descarregues o mesmo ativo duas vezes.

Escreve alt pelo significado, deixa alt vazio nos elementos decorativos. Testa ligação lenta, ficheiro ausente, proporções extremas e fundos claro e escuro. Verifica que o texto e a ação continuam legíveis sem a foto.

## Compor os gradientes da Answerme

Usa uma camada por função. Começa pelo fundo sólido. Mantém as paragens e opacidades como variáveis para ajustar a densidade sem mudar a estrutura.

1. Na capa, escurece o topo por baixo do menu. Faz a transição vertical do preto para #100720, #2D1459, #512397 e #8140C3. Concentra a zona clara perto da base. Mantém contraste sob o texto.
2. Para o horizonte usa uma elipse larga centrada, com interior preto, anel roxo e contorno luminoso fino. Recorta apenas o fundo. Coloca a ação principal na zona preta após o arco. Não desloques o botão por um número fixo que oculte o foco.
3. Na demonstração, reserva uma faixa inferior decorativa. Faz o desvanecimento de transparente a preto com um pseudo-elemento de pointer-events none. Não escureças mensagens, controlos, foco ou o botão de pausa.
4. Nos três cartões, combina fundo opaco em padding-box e borda de 1–2 px com gradiente em border-box. Varia entre coral e lilás, azul e turquesa, violeta e rosa. Para a luz móvel usa um setor estreito de conic-gradient. Os ícones ficam nítidos e o texto imóvel.
5. Na área de trabalho usa neutros e destaca só o essencial. Não replique o horizonte ou os efeitos contínuos dentro de tabelas e formulários. Verifica os extremos de cada gradiente, incluindo sobre fotografias e durante o movimento.
