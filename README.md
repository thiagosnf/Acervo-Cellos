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

## Publicar no GitHub Pages

1. Crie um repositório e envie **todos** os arquivos acima (inclusive `capas/` e o `.nojekyll`).
2. No repositório: **Settings → Pages → Build and deployment → Deploy from a branch** → branch `main`, pasta `/ (root)` → **Save**.
3. O endereço será `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

Depois de cada manutenção: `git add -A`, `git commit -m "atualiza biblioteca"`, `git push`. O GitHub Pages pode levar alguns minutos para mostrar a versão nova.

## Manutenção (com servidor)

1. `python servidor.py` e abra `http://localhost:8000`.
2. No computador, ligue **Configurações → Modo manutenção** para ver o Banco de obras e tudo o que ainda não está publicado.
3. Adicione/edite à vontade: o servidor grava `dados.json` e as capas em `capas/` sozinho, e faz um backup por dia em `backups/`.
4. Para atualizar o site, envie para o GitHub como acima.

## Usar sem servidor (celular, site publicado)

- Tudo o que você muda fica **só no aparelho** (marcar que tem, lista de desejos, itens novos, apagar). Quando o `dados.json` do site for atualizado, essas mudanças continuam valendo por cima da versão nova.
- Em **Configurações → Exportar backup** o aparelho baixa um arquivo `Acervo Cellos backup - DD MM AA.json` com tudo, incluindo a marcação do que mudou só ali. O botão mostra quantas alterações novas existem desde o último backup, e um pontinho vermelho aparece na engrenagem.
- Para levar essas mudanças para a biblioteca de verdade: abra o servidor, vá em **Configurações → Importar backup** e escolha o arquivo. Só entram as alterações marcadas; o que no servidor for mais novo não é sobrescrito. Depois é só publicar de novo.

### Cuidados

- Os dados do aparelho vivem no armazenamento do navegador. Limpar os dados do site apaga as alterações que ainda não foram exportadas. No iPhone/Safari, sites sem uso por cerca de 7 dias podem ser limpos: exporte com frequência e adicione o site à tela inicial.
- Sem o servidor, a busca de dados e capas em sites externos (BlogBBM, Comic Vine etc.) é bloqueada pelo navegador. Cadastro manual e as fontes que aceitam acesso direto continuam funcionando; para o resto, use a manutenção.
- O repositório do GitHub Pages é público: `dados.json` e `capas/` também.
