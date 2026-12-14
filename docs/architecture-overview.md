# Arquitetura e escopo técnico

## Organização do código

src/app/App.tsx: projetos, habilidades, experiência e contatos; src/app/components/figma: imagens; src/styles: tema.

## Fluxo de execução

```text
Navegador --> React/Vite --> projetos e links públicos
```

## Estado da implementação

Portfólio estático; PR #5 propõe atualização de escopo, tecnologias e acessibilidade. Não equivale a homologação dos sistemas apresentados.

A descrição considera a branch principal e identifica separadamente propostas em revisão. Um pull request não comprova que uma alteração foi integrada ou testada.

## Validação para entrega

npm ci; npm run build; conferir links, filtros, layout e dados profissionais. Revisar autorização de imagens e contatos antes de publicar.

## Decisões de manutenção

Preservar compatibilidade e arquivos de usuários, revisar alterações por pull request quando houver impacto funcional e registrar somente resultados de testes efetivamente executados. Não incluir credenciais, dados de clientes ou artefatos de produção no repositório.
