# Rumo — Controle de Homologação de Materiais

Site estático criado para controlar homologações de materiais ferroviários.

## O que esta versão faz

- Dashboard com indicadores de projetos, atrasos, atenção e progresso médio.
- Pipeline visual por etapa da homologação.
- Cadastro e edição de projetos.
- Filtros por busca, status, etapa e responsável.
- Agenda de prazos.
- Exportação em JSON e CSV.
- Importação de backup JSON.
- Salvamento local via `localStorage`, compatível com GitHub Pages.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie os arquivos `index.html`, `styles.css` e `app.js` para a raiz do repositório.
3. Vá em **Settings > Pages**.
4. Em **Build and deployment**, selecione:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Aguarde o GitHub gerar o link.

## Aviso importante

Nesta primeira versão, os dados ficam salvos apenas no navegador de quem usa o sistema.  
Para uso corporativo real, exporte backups JSON frequentemente.

## Caminho recomendado para evoluir com Supabase

Tabelas sugeridas:

- `projects`: empresa, material, tipo, laboratório, etapa atual, status, responsável, prazo, resumo.
- `project_events`: histórico de mudanças de etapa, decisões e comentários.
- `attachments`: laudos, fotos, relatórios, PDFs e links.
- `users`: perfis e permissões.
- `suppliers`: empresas e contatos.

A estrutura atual do `app.js` concentra persistência em poucas funções (`loadProjects`, `saveProjects`). Isso facilita trocar `localStorage` por Supabase depois.
