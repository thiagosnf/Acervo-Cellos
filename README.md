# Acervo Cellos

Estante pessoal de livros, mangás, quadrinhos, artbooks, revistas e catálogos. Funciona de dois jeitos:

- **Site publicado (sem servidor)** – abre no navegador, no computador ou no celular, lendo o `dados.json` e a pasta `capas/`.
- **Manutenção (com servidor)** – `servidor.py` no seu computador, para adicionar/editar itens e gravar `dados.json` e `capas/`.

## Arquivos

| Arquivo / pasta | Para quê |
|---|---|
| `index.html` | entrada do site (leva para `estante.html`) |
| `estante.html`, `estante.css`, `app.js` | o aplicativo |
| `dados.json` | a biblioteca |
| `capas/` | imagens das capas (`.webp`) |
| `app/img/` | logos e ícones |
| `servidor.py` | servidor de manutenção (só no seu computador) |
| `arquivo/migrar.py` | migração de dados antigos |
| `backups/` | cópias diárias feitas pelo servidor (não vai para o GitHub) |