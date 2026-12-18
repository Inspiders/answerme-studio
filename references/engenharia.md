# Engenharia e verificação

## Descobrir o projeto

Respeita as tecnologias do briefing e as convenções do repositório. Identifica os módulos existentes, as interfaces públicas, a forma de persistência e os testes. Evita reiniciar uma base de dados ou substituir a aplicação para fazer uma alteração localizada.

## Implementar um percurso completo

1. Define uma ação prioritária com critérios de aceitação. Desenha estados vazio, ocupado, erro, sucesso e falta de permissão. Explicita o que será simulado.
2. Confirma o contrato de dados com a equipa. Regista tipos, unidades monetárias, datas, códigos de erro e autorização. Se ainda não houver servidor, isola os dados locais num adaptador substituível.
3. No servidor valida sessão, empresa e permissões. Mantém segredos fora do frontend. Testa isolamento de clientes, duplicação de eventos e recuperação de falhas. Não ligues serviços pagos nem envios externos sem autorização.
4. Implementa o percurso e executa os testes definidos pelo projeto. Confirma o resultado no navegador com dados fictícios. Testa 320, 390, 768, 1024 e 1440 px, zoom, teclado, contraste e movimento reduzido.
5. Mostra o resultado e descreve o que ficou funcional, o que é demonstração e o que depende de integração. Para entregar ficheiros, exclui ambientes, credenciais, dados pessoais, cópias de bases locais e pastas de compilação.
