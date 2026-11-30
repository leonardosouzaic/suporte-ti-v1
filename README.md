# Suporte TI

Aplicativo web (PWA) com procedimentos de suporte de TI: passo a passo com progresso, checklists, campos para copiar, lista de IPs de impressoras e cofre de senhas criptografado. Funciona **offline** e pode ser **instalado** no celular ou no computador.

## Estrutura

```
index.html            página principal
styles.css            estilos (tema claro/escuro)
data.js               dados iniciais: categorias, procedimentos, IPs
app.js                lógica do app
sw.js                 service worker (offline)
manifest.webmanifest  configuração de instalação
icons/                ícones do app
```

## Publicar no GitHub Pages

1. Crie um repositório e envie todos os arquivos na raiz.
2. Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Abra `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/` (o HTTPS é necessário para o cofre e a instalação).

## Instalar

- **Android (Chrome):** botão de instalar no topo do app, ou menu ⋮ → *Instalar app*.
- **iPhone (Safari):** Compartilhar → *Adicionar à Tela de Início*.
- **Computador (Chrome/Edge):** ícone de instalar na barra de endereço.

## Atualizar o app

Depois de editar qualquer arquivo, aumente o número em `sw.js` (`const CACHE='suporte-ti-v2'`). Sem isso, os aparelhos continuam com a versão antiga em cache.

## Dados e segurança

- Os dados ficam no **aparelho** (localStorage). Use *Admin → Exportar dados* para fazer backup ou levar para outro aparelho.
- O cofre usa AES-GCM com chave derivada do PIN (PBKDF2). Senhas **nunca** vão para o código. Se esquecer o PIN, não há recuperação.
- **Atenção:** `data.js` contém IPs e o nome de domínio internos. Se o repositório for público, troque por valores genéricos antes de enviar, ou mantenha o repositório privado.
