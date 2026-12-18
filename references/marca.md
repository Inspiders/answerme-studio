# Sistema de marca

## Construir o logótipo

1. Extrai do produto uma ideia visual, três atributos e um contexto pequeno de uso. Se houver referências, identifica as qualidades desejadas, como peso, geometria e espaçamento. Desenha símbolos originais. Quando pedirem trabalho manual, constrói os vetores diretamente em SVG.
2. Explora silhuetas distintas em preto e branco. Compara o símbolo reduzido a 16 e 32 px e a assinatura horizontal num cabeçalho estreito. Ajusta curvas, espaço negativo, alinhamento ótico e distância entre letras. Evita depender de detalhes finos para distinguir o ícone.
3. Conserva uma matriz editável, exporta a assinatura horizontal, símbolo isolado e versões monocromáticas claras e escuras. Usa viewBox, sem fundo quando apropriado, sem fontes remotas ou scripts. Mantém uma versão com letras convertidas em curvas para distribuição. Documenta a fonte e a licença quando usadas. Descreve margem de proteção em unidades do próprio símbolo e tamanho mínimo após o teste.
4. Organiza em marca/logo/originais, marca/logo/exportados e marca/icones. Para nomear usa a marca e a variante, por exemplo aurora-horizontal-escuro.svg. No HTML usa o nome da marca como alt e deixa o alt vazio quando o desenho repetir um nome já visível.

## Criar a paleta e o guia

Parte da cor aprovada ou propõe uma cor principal ligada ao posicionamento. Separa cor da marca, ação, texto, fundo, superfície, borda e estados de sucesso, aviso e erro. Define tokens semânticos para cada tema em marca/cores/tokens.css. Uma cor de marca clara pode ter uma variante mais escura para texto no branco. Usa o mesmo significado entre páginas.

Entrega uma página HTML de amostras com HEX, RGB, nome, função, combinação de texto e fundo, exemplos de botões, campos, estados e logótipo sobre fundos reais. Inclui tipografia, escala, espaçamento, raios, ícones e movimento. Calcula contraste com (LmaisClara + 0.05) / (LmaisEscura + 0.05) usando luminância relativa sRGB linearizada. Procura 4,5 para texto normal e 3 para texto grande e elementos de interface necessários. Confere foco, hover e fundos translúcidos no contexto final. Indica o estado por texto ou símbolo além da cor.

## Exportar favicon e ícones

Usa o símbolo aprovado com margem suficiente, forma quadrada e leitura clara. Para exportar com Node e sharp instalados no projeto, a partir dessa pasta executa `node "<skill>/scripts/icones.cjs" "<simbolo.svg>" "<nova pasta de exportação>"`. Usa apenas SVG local de confiança. O comando cria favicon.svg, ICO de 16/32/48, PNG de 16/32/48/180/192/512 e um fragmento de manifesto. Confirma visualmente os PNG pequenos e redesenha uma versão simplificada quando necessário. Para ecrã inicial prepara também uma versão de fundo sólido adequado ao sistema.

Liga o SVG e o ICO no head, o PNG 180 como apple-touch-icon e os PNG 192/512 no manifesto se existir. Adapta caminhos relativos à landing ou public da aplicação. Integra entradas no manifesto existente preservando o restante. Confere o ícone servido, o separador, o tema claro e escuro e a cache. Não uses emojis como ícones.

## Exemplo visual

Consulta assets/marca para a assinatura e o favicon da demonstração. Cria símbolos próprios para cada novo projeto.
