"""Cria uma estrutura nova sem substituir ficheiros."""
import argparse
from pathlib import Path


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("destino", type=Path)
parser.add_argument("--nome", required=True, help="Nome da nova startup.")
args = parser.parse_args()
root = args.destino.expanduser().absolute()
if root.exists() or root.is_symlink():
    parser.error("Escolhe um destino novo. A pasta existente foi preservada.")
name = " ".join(args.nome.split())
if not name:
    parser.error("Indica o nome da startup.")
root.mkdir(parents=True)
for folder in ("estrategia", "marca/logo/originais", "marca/logo/exportados",
               "marca/icones", "marca/cores", "marca/tipografia", "marca/movimento",
               "marca/imagens/originais", "marca/imagens/web", "marca/ilustracoes", "marca/capturas",
               "produto", "landing", "frontend", "backend", "docs/contracts", "testes"):
    (root / folder).mkdir(parents=True)
guides = {
    "estrategia/brief.md": ["Nome, mercado e idioma", "Tecnologias por camada e código existente", "Preferências visuais e referências", "O que evitar", "Primeira entrega e ação principal", "Quem usa e quem paga", "Problema e alternativa atual", "Proposta de valor", "Hipóteses e evidências", "Teste e critério de decisão"],
    "marca/guia.md": ["Nome e tom de voz", "Logótipo, variantes e proteção", "Cores, contraste e gradientes", "Fontes, tamanhos e densidade", "Imagens, recortes e direitos de uso", "Ícones e favicon", "Animações e movimento reduzido"],
    "produto/mvp.md": ["Percurso até ao primeiro resultado", "Perfis e permissões", "Planos, custos e limites", "Dados, integrações e erros", "Critérios de aceitação", "Fora da primeira versão"],
    "docs/lancamento.md": ["Verificações antes de publicar", "Métricas e privacidade", "Suporte", "Responsáveis e pendências", "Recuperação e reversão"]
}
for file, headings in guides.items():
    (root / file).write_text("# " + name + "\n\n" + "\n\n".join("## " + h for h in headings) + "\n", encoding="utf-8")
(root / "marca/imagens/fontes.csv").write_text("ficheiro,origem,autor,licenca,restricoes,uso,alt\n", encoding="utf-8")
(root / ".gitignore").write_text(".env*\n!.env.example\nnode_modules/\n.next/\ndist/\n*.pem\n*.key\n", encoding="utf-8")
print(root)
