# Answerme Studio

**Uma skill para o Codex que ajuda a transformar uma ideia de startup em marca, interface e produto funcional.** O primeiro passo é uma conversa sobre o nome, o público, as tecnologias e as preferências visuais.

[Descarregar ZIP](https://github.com/Inspiders/answerme-studio/archive/refs/heads/main.zip) · [Guia de descoberta](references/briefing.md) · [Guia da coleção](references/colecao.md)

## Experimentar sem instalar

1. Descarrega o ZIP e extrai a pasta completa.
2. Abre `assets/estudio/colecao/index.html` no navegador. Muda o ritmo, pausa cada cartão e experimenta as duas fontes com o teu próprio texto. Se o dispositivo usar movimento reduzido, escolhe **Ver animações**.
3. Abre `assets/estudio/index.html` para comparar tipografia, tamanhos e gradientes. **Guardar preferências** exporta um JSON que podes anexar ao teu pedido.

As duas páginas funcionam offline. Os dados apresentados são fictícios.

![Galeria com seis cartões animados e amostras das fontes Ponto e Bloco](assets/colecao.png)

## Instalar no Codex

Copia a pasta extraída para a pasta de skills do Codex e dá-lhe o nome `answerme-studio`. Confirma que o ficheiro `SKILL.md` ficou diretamente dentro dela. Se já tiveres uma versão personalizada, guarda-a antes de atualizar.

Também podes instalar com Git. Se definiste `CODEX_HOME`, usa esse diretório no lugar de `$HOME/.codex`.

```sh
git clone https://github.com/Inspiders/answerme-studio.git "$HOME/.codex/skills/answerme-studio"
```

Abre uma nova conversa no Codex. Se a skill ainda não aparecer, reinicia a aplicação.

## Primeiro pedido

> Usa $answerme-studio para criar uma plataforma de reservas para salões de beleza. Antes de começar, pergunta pelo nome, público, tecnologias e estilo visual. A primeira entrega deve permitir escolher um serviço e reservar uma hora livre.

Se já tiveres um projeto, podes limitar o trabalho a uma parte.

> Usa $answerme-studio para rever a minha landing. Mantém o HTML existente, reduz os cartões, melhora a leitura no telemóvel e apresenta uma prévia com movimento suave.

## O que está incluído

| Área | Recursos |
| --- | --- |
| [Estratégia](references/startup.md) | Público, proposta de valor, hipóteses, preço e lançamento |
| [Marca](references/marca.md) | Logótipo em SVG, cores, favicon e variantes |
| [Tipografia](references/escala.md) | Escala compacta, tamanhos responsivos e contraste |
| [Imagens](references/imagens.md) | Organização de fotografias, recortes e gradientes |
| [Movimento](references/interface.md) | Entrada progressiva, demonstrações, pausa e acessibilidade |
| [Coleção](references/colecao.md) | Seis cartões, sete SVG e fontes Answerme Ponto e Bloco em TTF e WOFF2 |
| [Engenharia](references/engenharia.md) | Contratos de API, separação de dados simulados e reais, testes e entrega |

A edição pública inclui a skill e os exemplos de design. O código privado da plataforma Answerme fica fora deste repositório.

## Ferramentas opcionais

Executa estes comandos a partir da raiz do repositório. No Windows, podes usar `py` no lugar de `python`.

```sh
python scripts/iniciar.py meu-projeto --nome "Minha Startup"
```

O comando cria uma nova pasta com documentos de briefing, marca, produto e lançamento, além dos diretórios de frontend, backend e testes. Recusa substituir uma pasta existente. A implementação da aplicação é feita com o Codex a partir do briefing.

Para exportar ícones de um SVG local de confiança, usa Node.js com `sharp` disponível no diretório de trabalho e indica uma nova pasta de saída.

```sh
node scripts/icones.cjs assets/marca/favicon.svg meus-icones
```

Os ficheiros de fonte já estão prontos. Para modificar o desenho, edita as matrizes em `scripts/fontes.py` e executa o script com Python 3.10 ou superior, FontTools e Brotli. O script substitui os ficheiros gerados na coleção.

## Créditos

As animações usam [Anime.js 5.1.0](assets/estudio/colecao/vendor/LICENSE.md). A tipografia de leitura usa [Inter](assets/estudio/Inter-LICENSE.txt). Os avisos de licença acompanham esses componentes. A assinatura Answerme e o favicon são referências visuais da demonstração. Cria uma identidade própria para o teu produto.
