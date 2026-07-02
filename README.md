# AutoPet — Sistema de alimentação automático para pets

Protótipo de interface (Front-end) do sistema de informação modelado no
**Trabalho 2 de Teoria Geral de Sistemas (IFES)**. Esta é a evolução do
protótipo original criado no Figma Make, agora alinhado aos diagramas SysML
(requisitos, casos de uso, BDD/IBD, máquinas de estado e sequência).

🔗 **Demo online:** https://jvitorcalmon.github.io/autopet-app/
(publicada no GitHub Pages a partir da branch `gh-pages`)

📦 **Repositório:** https://github.com/jvitorcalmon/autopet-app

> Para atualizar a demo após mudanças no código: rode `npm run build` e
> republique o `dist/index.html` na branch `gh-pages`.

O aplicativo simula a visão do tutor sobre o alimentador: acompanhar
reservatórios, alimentar sob demanda, programar horários, ativar o Modo
Inteligente, consultar histórico e receber notificações.

## Como apresentar (sem instalar nada) — recomendado

Use o arquivo **portátil e offline**:

- `Prototipo-Portatil.html` (nesta pasta) **ou**
- `../Prototipo-Alimentador-Automatico.html` (na raiz do Trabalho 2)

É um único arquivo HTML autocontido (todo o JS/CSS embutido). Basta dar um
**duplo-clique** para abrir no navegador — funciona sem internet, ideal para a
apresentação. Para uma visão de celular, abra as ferramentas de desenvolvedor
(F12) e ative o modo dispositivo (Ctrl+Shift+M).

## Como rodar em modo desenvolvimento

Requer Node.js 18+.

```bash
npm install     # instala as dependências
npm run dev     # inicia o servidor de desenvolvimento (Vite)
```

## Como gerar o arquivo portátil novamente

```bash
npm run build   # gera dist/index.html (arquivo único, offline)
```

O build usa `vite-plugin-singlefile`, que embute todo o JS e CSS em um único
`dist/index.html`. Copie-o com o nome que preferir para distribuir.

## Estrutura

- `src/app/state.tsx` — estado compartilhado (pets, reservatórios,
  notificações). Cada campo/ação referencia a operação SysML correspondente.
- `src/app/components/` — telas: `Dashboard` (Início), `Schedule` (Horários),
  `History` (Histórico), `Notifications` (Alertas), `Settings` (Ajustes) e
  `Layout` (navegação inferior).
- O roteamento usa `createHashRouter` para funcionar também via `file://`.

## Mapeamento de componentes (Seção 4.2)

A tela **Ajustes → Rastreabilidade SysML** lista, dentro do próprio app, a
correspondência entre cada elemento de interface e a operação disparada nos
diagramas comportamentais (SD/STM) e estruturais (BDD/IBD). O mesmo mapeamento
está no relatório.

---

Baseado no bundle original do Figma Make:
https://www.figma.com/design/yhSqu9poeMnYJF9VboNjCP/Smart-Pet-Feeder-App-UI
