# Corpo Musical — Site, funil e Black Musical (Chris Busato)

## Visão geral
- **O que é:** site e funil de vendas do **Corpo Musical**, a metodologia de dança da **Chris Busato** (dança a dois, musicalidade, "Mapa da Dança" em 6 fases). O site vende:
  - a vivência **Brincando na Música** (presencial em SP e online/gravação);
  - os produtos baratos (módulos, Encontro Sobre Vergonha na Dança etc.);
  - o **Programa / Comunidade Corpo Musical** online;
  - o **MasterMove**, encontro presencial mensal em São Paulo.
- **Campanha mais recente:** **Black Musical**, de 11/11/2026 até a virada de 30/11 para 01/12/2026 no horário de SP. Pelo `black-musical-config.js`, ela **já terminou**.
- **Meu papel (Rafael):** gestor de tráfego e coprodutor. Faço site e landing pages, funil, automações de WhatsApp e Instagram, área de membros, relatórios de Meta Ads e listas de remarketing/disparo.
- **Combinado de trabalho com o Claude:**
  - O Claude edita os arquivos.
  - Commit e push: o Claude pode fazer pelo chat quando o repositório estiver conectado à sessão (com o pedido do Rafael). Senão, o Rafael roda os comandos.
  - Respostas sempre em português.

## Onde as coisas estão
- **Repositório GitHub:** https://github.com/chrisbusatopj/chrispj (remote `origin`), branch **`master`**.
  - Também existe o remote antigo `origin-anterior`: https://github.com/idkafael/chrisbusato.git. Não usar.
- **Pasta local neste computador:** `D:\DownloadsHD\SITE DA CHRIS`
- **Site no ar:** https://chrisbusato.com, hospedado na **Vercel** com deploy automático a cada push na `master`. Nome do projeto/conta na Vercel: **A CONFIRMAR**.
- **Rotas principais** (definidas em `src/main.jsx`):

  | Rota | O que abre |
  |---|---|
  | `/` | Brincando na Música (gravação) |
  | `/2` e `/3` | Variações do Brincando na Música |
  | `/presencial` | Corpo Musical Presencial |
  | `/vergonha` e `/vergonha37` | Encontro Sobre Vergonha na Dança |
  | `/casais` | Date Fora do Comum |
  | `/online` | Clube Musical |
  | `/assinatura` | Assinatura |
  | `/aovivo` | Ao Vivo |
  | `/quiz` | Quiz |
  | `/admin` | Painel de alunos e pagamentos (`?secret=`) |
  | `/up` | Caixa Secreta |
  | `/blackmusical` e `/black2` | Página de **oferta** da Black, online (`BlackMusicalOfertaLP.jsx`) |
  | `/mastermove` | **O Último MasterMove — versão Natal** (`NatalMusicalLP` com `modo="mastermove"`, desde 14/12/2026): mesma decoração e copy do `/natal2`, VSL própria do MasterMove, só as ofertas presenciais (Individual e Casal) e comparativo online × presencial. Link "Quero fazer parte do online" leva ao `/natal2`. O botão do topo desce direto para as ofertas (`#ofertas-presencial`). Card "Onde acontecem os encontros" (objeto `LOCAL_MM` no `NatalMusicalLP.jsx`): Território da Dança, Av. Vereador José Diniz, 285 – Santo Amaro, São Paulo – SP, domingos das 9h às 12h, próxima data 17 de janeiro, com link para o Google Maps. Aparece no topo, na seção do MasterMove e acima dos cards de oferta. |
  | `/mastermove-black` | Página antiga da Black do MasterMove (`BlackMusicalOfertaLP modo="mastermove"`, com "15 meses"), guardada só como referência. |
  | `/black` e `/blackmusical-espera` | Página do **grupo de WhatsApp** da Black, com contagem regressiva (`BlackMusicalLP.jsx`) |
  | `/corpomusical` | Tela de escolha entre online e MasterMove (`PropostaLP escolherModalidade`). Quem escolhe o MasterMove vai para `/mastermove`. `/corpomusical#presencial` continua abrindo a página do MasterMove. |
  | `/corpomusical1`, `/corpomusical2` e `/corpomusical3` | Variações da proposta |
| `/natal` | Página dos **anúncios**: grupo de WhatsApp do Natal Musical (`BlackMusicalLP natal`), com pisca-pisca e neve. A mesma página, sem o visual de Natal, abre em `/black`. |
| `/natal2` (e `/natal-oferta`) | **Página de vendas do Natal Musical, só o online** (`NatalMusicalLP.jsx`; voltou para o `/natal2` em 28/12/2026). Copy do PDF LANDING_PAGE_NATAL. "Quero fazer parte do online" leva às ofertas Semestral e Anual; cada botão abre a janela de nome e WhatsApp, salva o lead e segue para o checkout da Cakto (os da Black, mesmo preço). "Quero fazer parte do presencial — SP" leva ao `/mastermove`, que aponta de volta para o `/natal2`. |
| `/natal3` | Página do grupo do WhatsApp com a copy "Versão Final" da Chris (`NatalGrupoLP.jsx` + `natal-grupo.css`, feita em 27/12/2026; ficou no `/natal2` por um dia). Google Doc "Natal Musical" `10nJ0Ytgr54gcrX7l8jDEvwxB8VIMW2bBeITt1pktTWI`. |

- **Arquivos que NÃO vão para o GitHub** (pelo `.gitignore`):
  - `.env.local`: credenciais locais. **Não abrir, não commitar, não colar em chat.** Copiar à mão para o notebook.
  - `node_modules/` e `dist/`: não copiar, são recriados com `npm install` e `npm run build`.
- **Arquivos da pasta que podem estar fora do Git.** Conferir com `git status` antes de migrar. **A CONFIRMAR** se estão no repositório:
  - `Campanhas_vivencias_e_programas.xlsx`
  - `analise_vivencias/`, `output/`, `outputs/`, `tmp/`
  - `Imagem do Codex 24 de set. de 2026, 23_33_56.png`
  - `.agents/`, `.claude/`, `skills-lock.json`
- **Fora da pasta do projeto:**
  - Capas da área de membros: `C:\Users\tailo\Downloads\claude chris` (arquivos 03 a 15). Novas capas ficam onde o Rafael salvar (**A CONFIRMAR**).
  - Relatórios de vendas exportados da Cakto (`orders_report_5.csv`). Podem ser baixados de novo no painel da Cakto, em Vendas → Exportar.
  - Listas de remarketing/disparo: ficaram só no chat do Claude e foram enviadas como arquivo. Ver a seção "Estado atual".
- **Links importantes:**
  - **Grupo de WhatsApp da Black:** https://chat.whatsapp.com/JAUoLO33t1t4VnjHUsxeFb
  - **Grupo de WhatsApp padrão do site** (`site-destinations.js`): https://chat.whatsapp.com/Bsv2jPif2JH8RHbsFc3LZC
  - **WhatsApp do `/quizz`:** wa.me/5511967068271
  - **Checkouts da Black** (Cakto, configurados em `server/blackmusical.js`):
    - Semestral padrão: https://pay.cakto.com.br/p6uv2hf_1318168
    - Semestral aluno: https://pay.cakto.com.br/3ehqxnn
    - Anual padrão: https://pay.cakto.com.br/pj42tqs
    - Anual aluno: https://pay.cakto.com.br/3ag5fxx
    - MasterMove: https://pay.cakto.com.br/yyd7dpq_1333801 (aluno: **ainda não existe**)
    - MasterMove Casal: https://pay.cakto.com.br/djpixet
    - Antigo "Mastermove Casal" fora da Black: https://pay.cakto.com.br/54u3tjt_1235623
  - **Área de membros na Cakto (Members V3):** "Área de membros de Black Musical", id `610391a9-fe86-4068-a878-f0d0fbd3b250`. A Cakto está conectada ao Claude como conector (OAuth, conta da Chris).
  - **Área de membros na Kiwify** (Programa O Corpo Musical, conta da Chris, acessada por um perfil do Chrome logado nela): https://dashboard.kiwify.com/members-area/75627e30-0b41-401d-8db6-30d13067ae9c/editor
  - **Briefing da Black** (Google Doc, "Segunda página" = copy do `/black`): https://docs.google.com/document/d/1-kdpwcyhQGdD1Ay4b2K2R2LByK31MM1k70S5uZv_b9U
  - **VSL da Black** (vturb): player `vid-6af4d1a9aafdc81a284bc770`. A página do MasterMove (`/mastermove`) usa a VSL própria `vid-6b1d4b2b173190be2cac8b7c` (desde 12/12/2026).
  - **Meta Ads:** campanha `[⏳] [LEADS ][GRUPO BLACK MUSICAL]`, com orçamento de R$ 100/dia, anúncio → `/black` → grupo. Conta de anúncios: **A CONFIRMAR**.
  - **Leads:** são gravados numa planilha via Google Apps Script (variável `LEADS_GOOGLE_SCRIPT_URL`).
  - **Automações:**
    - **ZapVoice:** no WhatsApp, a frase "vim do site da chris" responde com o link do grupo.
    - **Ferramenta de comentário→DM no Instagram** (nome **A CONFIRMAR**, "o ManyChat brasileiro"): a palavra "musical" envia a DM com um botão para `chrisbusato.com/black`.
    - **Leona:** fluxo X1 no número da Chris (out/2026), que também é usado para suporte.

## Como rodar / editar
- **Stack:**
  - Vite 5 e React 18 (SPA), react-router-dom 7, `motion`.
  - Funções serverless da Vercel em `api/`, com handlers em `server/`.
  - Supabase (leads do quiz e painel admin) e Cakto (pagamentos).
- **Estrutura:**
  - As páginas ficam na raiz como `*LP.jsx`, com CSS próprio (`black-musical-oferta.css`, `black-musical.css` etc.).
  - Imagens em `images/` (preferir `.webp`).
  - Rotas em `src/main.jsx`.
- **Rodar localmente:**
  ```
  cd "<pasta do projeto>"
  npm install
  npm run dev        # servidor local do Vite
  npm run build      # confere se o projeto compila
  ```
  O `vite.config.js` sobe uma API local para `/api/assinatura?action=blackmusical` e `/api/leads-assinatura`. Ela lê as variáveis `LEADS_*` e `BLACKMUSICAL_*` do `.env.local`.
- **Publicar:** commit e push na `master`, e a Vercel publica sozinha. Modelo de comando:
  ```
  git add <arquivos>
  git commit -m "mensagem"
  git push origin master
  ```
  Depois do push, esperar uns 2 minutos e abrir o site em aba anônima.
- **Cuidados ao editar** (aprendidos na prática):
  - Os arquivos usam **CRLF** (Windows). Mantenha assim.
  - `.bf-page button{font:inherit}` sobrescreve estilos de botão. Use seletores mais específicos, como `.bf-page .bf-oferta-botao`.
  - As ofertas online aparecem no JSX na ordem `['anual','semestral']`. No desktop, o CSS inverte a ordem (Semestral à esquerda, Anual à direita). No celular, o Anual vem primeiro.
- **Variáveis de ambiente** (só os nomes; os valores ficam no `.env.local` e na Vercel):
  - `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_ANON_KEY`
  - `ADMIN_SECRET`, `DASHBOARD_SECRET`
  - `CAKTO_CLIENT_ID`, `CAKTO_CLIENT_SECRET`, `CAKTO_SDK_CLIENT_ID`
  - `CAKTO_ASSINATURA_ENABLED`, `CAKTO_ASSINATURA_OFFER_MENSAL`, `CAKTO_ASSINATURA_OFFER_ANUAL`, `CAKTO_ASSINATURA_CHECKOUTS`
  - `CAKTO_OFFER_MENSAL`, `CAKTO_OFFER_TRIMESTRAL`, `CAKTO_OFFER_ANUAL`
  - `CAKTO_PRODUTO_PRESENCIAL_OUTUBRO_2026`, `VAGAS_PRESENCIAL_TOTAL`
  - `LEADS_GOOGLE_SCRIPT_URL`
  - `BLACKMUSICAL_ALUNOS_EMAILS` (opcional; substitui a lista de `server/blackmusical-alunos.js`)
  - `BLACKMUSICAL_CHECKOUT_{PLANO}_{CATEGORIA}` (opcional; substitui um checkout). Exemplos: `BLACKMUSICAL_CHECKOUT_MASTERMOVE_CASAL_PADRAO`, `BLACKMUSICAL_CHECKOUT_ANUAL_ALUNO`.

## Estado atual
- **Pronto e funcionando** (até a última verificação):
  - **`/blackmusical` (oferta online):**
    - Hero com VSL; o botão leva para `#como-transforma`, nunca direto para a oferta.
    - Seção "4 estados do corpo", com um 5º card "Corpo Musical".
    - Trilha das 6 fases em cards.
    - ParaQuem em 2 colunas.
    - Aulas temáticas com capas.
    - Comunidade.
    - Depoimentos.
    - Ofertas Semestral/Anual com selo "+3 meses".
    - Caixa "Já sou aluno": o servidor valida o e-mail contra a lista de alunos e escolhe o checkout de aluno.
    - Modal que pede nome e WhatsApp, salva o lead (sendBeacon), dispara o Pixel `Lead` e redireciona ao checkout levando as UTMs.
  - **`/mastermove`:**
    - Mesma base da página online, com a seção "O online traz o conhecimento. O MasterMove traz a aplicação presencial."
    - Dois cards lado a lado: **MasterMove Presencial**, 12x R$ 167 ou R$ 1.717,73 à vista; e **MasterMove Casal**, 12x R$ 330 ou R$ 3.397 à vista ("equivale a 12x R$ 165 por pessoa").
    - Os dois com "Incluso: todo o online por 15 meses".
    - A caixa de aluno fica escondida enquanto `MASTERMOVE_ALUNO_DISPONIVEL = false`.
  - **`/black` (página do grupo):** copy da "Segunda página" do briefing e contagem "Faltam … para acabar a Black Musical". A contagem **some quando chega a zero**, o que já aconteceu em 01/12/2026.
  - **Texto:** a palavra "bônus" foi trocada por "incluso" em todo o site.
- **Publicação:** os commits do MasterMove, do casal e da troca "bônus"→"incluso" já estão no GitHub (01/12/2026). A partir de 01/12 o Claude pode fazer commit e push direto pelo chat, com o repositório conectado à sessão.
- **Área de membros na Cakto (Black Musical)** — 8 seções em rascunho, cada uma com seus módulos:

  | Seção | Módulos |
  |---|---|
  | Comece por Aqui | Comece por Aqui, Comunidade no WhatsApp |
  | FASE 01 · Música — A Linguagem | Introdução à Fase Musical (aulas 01 a 07 criadas), Musicalização (vazio), Musicalidade (aulas 01 a 10 criadas) |
  | FASE 02 · Corpo — O Instrumento | Introdução — O Corpo, Percepção Corporal |
  | FASE 03 · Movimento — A Expressão | Movimento e Expressão |
  | FASE 04 · O Outro — O Diálogo | Introdução — A Dança a Dois, Diálogo Rítmico, Elementos da Interação |
  | FASE 05 · Integração | Integração |
  | FASE 06 · Vida Musical | Vida Musical |
  | Para Revisitar · Não Perca os Replays | Replay das Aulas ao Vivo, Replay dos MasterMoves |

  - **Problemas encontrados em 24/11:**
    - A aula **06 está duplicada** em "Introdução à Fase Musical".
    - As aulas 01 e 02 têm o mesmo título.
    - A aula **11 de Musicalidade** ("Encontrando o Contratempo da Música") já está na biblioteca de vídeos, mas ainda não virou aula.
  - **Combinado para automatizar:** o Rafael sobe todos os vídeos de uma vez na biblioteca, com o número na frente do nome do arquivo (01, 02…). Depois o Claude cria as aulas pela API da Cakto (`members_modules_lessons_create` com `video_id`), na ordem e com os títulos limpos.
  - Capas e thumbnails **só podem ser enviadas pelo painel**, à mão.
- **Capas em produção** (geradas no ChatGPT):
  - "Formulário de Boas-vindas" (seção Comece por Aqui): pronta; faltava centralizar o título.
  - "Passos Musicais" (Fase 4, também usada na Kiwify): em ajuste para seguir a estética das capas da Fase 4.
- **Disparos no WhatsApp** (remarketing para compradores baratos):
  - **Lista base:** `compradores-sem-produto-caro-v2.csv`, com **743** contatos. São pessoas que já compraram algo, mas nunca um produto caro: nada pago ≥ R$ 300 e nada de Black, MasterMove, Programa, O Corpo Musical, O Caminho Musical, Comunidade ou Professores.
  - **Fora da lista:** os 5 números do teste, Roberto Yamada, Fernando Milton, Simone Costa e Paulo Celso.
  - **Já enviados:** lotes de 30 números, ordenados por compra mais recente e divididos em 10 mensagens diferentes (3 números por mensagem). Os lotes **1 a 5** já saíram (`disparo-lote1-v2.csv`, `disparo-lote2.csv` … `disparo-lote5.csv`). **Restam 593.**
- **Relatórios de Meta Ads da campanha do grupo:**

  | Período | Investimento | Leads | Custo por lead |
  |---|---|---|---|
  | 26/11 | R$ 84,88 | 23 | R$ 3,69 |
  | 27/11 | R$ 129,29 | 58 | R$ 2,23 |
  | 28/11 | R$ 53,67 | 46 | R$ 1,17 |
  | 29/11 | R$ 99,48 | 61 | R$ 1,63 |
  | **Total (máximo)** | **R$ 367,66** | **188** | **R$ 1,96** |

  - Total: 12.595 impressões, 9.046 pessoas alcançadas, 811 cliques no link (CTR de 6,44%).
  - O anúncio **02** é o que mais entrega, e o **05** é o mais barato.
- **Bugs e pontos em aberto conhecidos:**
  - Não existe checkout de aluno para o MasterMove (`ALUNO: ''`).
  - O texto "15 meses de online **para os dois**" no card Casal não foi confirmado com a Chris.
  - Ainda não está confirmado se o 12x R$ 167 bate com o parcelamento real do checkout `yyd7dpq_1333801`.
  - `TERMOS_URL` está vazio, então o checkbox de Termos de Uso não aparece.
  - A Black acabou: **A CONFIRMAR** o que as páginas `/blackmusical`, `/mastermove` e `/black` devem mostrar agora (encerrar, prorrogar ou redirecionar).

## Próximos passos
1. Página de Natal em `/natal` (protótipo, em construção).
2. Decidir com a Chris o pós-Black: prorrogar (mudar `BLACK_MUSICAL_END` em `black-musical-config.js`) ou trocar as páginas e os checkouts para a condição normal.
3. Área de membros na Cakto:
   - Apagar a aula 06 duplicada.
   - Criar a Aula 11 de Musicalidade.
   - Subir os vídeos restantes na biblioteca e pedir ao Claude para criar as aulas (a Musicalidade tem cerca de 52 aulas).
   - Subir as capas pelo painel.
   - Publicar as seções, que estão em rascunho.
4. Finalizar as capas "Formulário de Boas-vindas" (título centralizado) e "Passos Musicais" (estética da Fase 4).
5. Continuar os disparos em lotes de 30 a partir da lista de 593 restantes, sem repetir quem já recebeu.
6. Quando existir o checkout de aluno do MasterMove: colocar o link em `server/blackmusical.js` e mudar `MASTERMOVE_ALUNO_DISPONIVEL` para `true`.
7. Opcionais:
   - VSL própria do MasterMove.
   - URL dos Termos de Uso.
   - Comparar os leads da campanha com as entradas reais no grupo (custo por pessoa no grupo).

## Decisões e preferências
- **Identidade visual:**
  - Fundo creme/bege (#f6e7d8 / #efe0cc), marrom café (#3b2418) e dourado envelhecido (#c9a46a).
  - Títulos em serifa (Playfair Display e Lora nas ofertas, por legibilidade).
  - Arcos creme e linhas douradas finas.
  - A faixa de destaque é bege, não preta (a preta "destoava").
- **Capas da área de membros:**
  - Mesma coleção: foto quente (golden hour), arcos creme nas bordas, logo "Corpo Musical" pequeno no topo e título em serifa.
  - Na Fase 4 o título vem em MAIÚSCULAS na parte de baixo.
  - Quando não aparecer pessoa, usar mockup (notebook ou celular).
  - **Não trocar o rosto nem a identidade da Chris.** Acabaram as fotos dela, então capas novas usam frames das aulas ou ficam sem pessoas.
  - Sem ícones de play nem de plataforma.
- **Imagens:** o Rafael gera tudo no **ChatGPT**. O Claude escreve **prompts completos, com todo o contexto, dentro de bloco de código**. Não usar ferramentas de imagem do Claude.
- **Copy:**
  - Usar sempre **"incluso"**, nunca "bônus".
  - Não informar o dia exato em que a Black acaba; mostrar só a contagem "faltam X".
  - Tom acolhedor, com o foco em "dançar além dos passos" e "Base Musical".
- **Ofertas da Black:**

  | Oferta | Padrão | Aluno (30% off) |
  |---|---|---|
  | Online Semestral | R$ 582 | R$ 407,40 |
  | Online Anual (12 + 3 meses = 15) | R$ 1.164 | R$ 814,80 |
  | MasterMove | 12x R$ 167 / R$ 1.717,73, com todo o online incluso por 15 meses | — |
  | MasterMove Casal | 12x R$ 330 / R$ 3.397 | — |

  - Quem conta como aluno: compras pagas de R$ 500 ou mais (lista em `server/blackmusical-alunos.js`, com 44 e-mails).
- **Funil:** o botão do hero leva para a explicação, nunca direto para a oferta. O lead é salvo antes de redirecionar ao checkout.
- **Disparos:** mensagens de utilidade para quem já comprou. Sempre 10 mensagens diferentes, 3 números por mensagem, lotes de cerca de 30, para não derrubar o número. Envio semiautomático, sem extensão que mande sozinha, por risco de bloqueio.
- **Relatórios para o WhatsApp:** no formato "📊 RELATÓRIO DIÁRIO — … | data", com investimento, impressões, cliques, leads e custo por lead, os anúncios que mais trouxeram leads e, no final, "📈 Total da campanha". Nos relatórios desta campanha, **sem** a parte "o que funcionou / não funcionou".
- **Duração dos acessos:** produto com "Presencial" no nome = 6 meses; MasterMove = 12 meses; MasterMove comprado na Black = 15 meses. Controle na aba "Alunos Programa" da planilha AGENDA GERAL (Google Sheets `1QgdGgLuaiiJ2v6uZ-iU-hlb2KVZ-yPMx3ByMpRcf9q8`).

## Contatos e contexto
- **Chris Busato:** a expert, criadora do Corpo Musical e dona das contas (Cakto, Kiwify, Meta e o WhatsApp de suporte). Aprova copy e oferta.
- **Rafael:** tráfego, coprodução, site, funil, automações e relatórios.
- **Parceiro de dança da Chris nas aulas** (aparece nas capas da Fase 4): nome **A CONFIRMAR**.
- Outras pessoas da equipe (suporte, edição de vídeo): **A CONFIRMAR**.
