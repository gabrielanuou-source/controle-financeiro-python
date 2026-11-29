# Instagram — @precisioncentroodontologico

Guia de Instagram aplicado à Precision: como o algoritmo distribui, como escrever para ser encontrado na busca, qual formato usar para cada objetivo, como programar e como medir. Leia sempre que o pedido envolver Instagram (praticamente todo post).

## 1. Como o Instagram funciona hoje (2025–2026)
- **É um motor de descoberta, não só um feed de seguidores.** A maior parte do alcance vem de recomendações para quem **ainda não segue** (Reels e Explorar). Número de seguidores é vaidade; o que importa é alcance, salvamentos, compartilhamentos, visitas ao perfil e **mensagens de agendamento**.
- **Os sinais mais fortes:** tempo de visualização (os 3 primeiros segundos decidem um Reel) e **envios por direct** (quando alguém manda o post para outra pessoa). Um envio vale bem mais que uma curtida.
- **A busca agora é por palavra-chave**, não por hashtag. O Instagram lê a legenda, o texto na tela, o áudio falado e o texto alternativo da imagem. Google e Bing também indexam legendas.
- **Hashtags: no máximo 5 por post** (limite do próprio Instagram). Elas só categorizam; não dão alcance sozinhas.

## 2. Cada formato tem um trabalho
| Formato | Trabalho principal | Use para |
|---|---|---|
| **Reels** | alcançar quem não conhece a clínica | bastidores, dentista explicando uma dúvida em 20s, tour pelo consultório, "um dia na recepção" |
| **Carrossel** | gerar salvamentos e autoridade | mitos e verdades, etapas do implante, comparações |
| **Stories** | manter quem já segue por perto | enquetes ("Você tem medo de dentista?"), caixinha de perguntas, lembretes, repost dos posts do feed |
| **Foto única** | reforçar a marca para seguidores | frases, datas comemorativas, avisos |

**Para a Precision:** o feed de carrosséis e imagens constrói autoridade, mas quem traz pacientes novos da região são os **Reels**. Sugira pelo menos **1 Reel por semana**, de preferência sobre implante (prioridade comercial). Roteiro: gancho em até 3s → explicação curta → CTA; texto na tela, porque muita gente assiste sem som.

## 3. Legenda que aparece na busca (SEO do Instagram)
1. **Palavra-chave nos primeiros ~125 caracteres**, de forma natural. Pense em como o paciente pesquisa:
   - "implante dentário em São José", "dentista no Kobrasol", "prótese fixa", "tratamento de canal", "aparelho para adulto"
   - Ex.: ~~"Perdeu um dente? Existe solução fixa."~~ → **"Perdeu um dente? O implante dentário é uma solução fixa — e você encontra aqui no Kobrasol, em São José."**
2. Repita 1–2 variações no corpo (sem encher de palavras-chave, porque o Instagram pune isso).
3. **A legenda precisa combinar com a imagem.** O Instagram confere se o texto e o visual falam da mesma coisa.
4. **Texto alternativo (alt text):** ao programar, em "Configurações avançadas → Escrever texto alternativo", descreva a arte com a palavra-chave. Ex.: "Arte cinza da Precision com o título: Perdeu um dente? Existe solução fixa — implante dentário."
5. **Localização:** marque "Precision Centro Odontológico" ou "Kobrasol, São José" em todo post. Ajuda na busca local.

## 4. Hashtags (máximo 5)
Monte **sempre 5**: 2 de tema + 2 locais + 1 da marca. Prefira hashtags de nicho às gigantes (#dentista sozinha não ajuda).

| Conjunto | Hashtags |
|---|---|
| Implante | #implantedentario #protesesobreimplante #dentistasaojose #kobrasol #PrecisionOdonto |
| Prótese | #protesedentaria #reabilitacaooral #dentistasaojose #kobrasol #PrecisionOdonto |
| Ortodontia | #ortodontia #aparelhoadulto #dentistasaojose #kobrasol #PrecisionOdonto |
| Endodontia | #tratamentodecanal #endodontia #dentistasaojose #kobrasol #PrecisionOdonto |
| Clínico geral | #limpezadental #prevencao #dentistasaojose #kobrasol #PrecisionOdonto |
| Datas | #feliznatal (ou a data) #saojosesc #kobrasol #PrecisionOdonto |

Varie os conjuntos conforme o tema; não cole o mesmo bloco em todos os posts. **#PrecisionOdonto** é a hashtag da marca: use sempre.

## 5. Conteúdo que as pessoas compartilham
Pergunte-se: "alguém mandaria isso para a mãe, o marido ou um amigo?" Funciona:
- Respostas para dúvidas reais da recepção ("dói?", "quanto tempo demora?", "tem idade?"; nunca "quanto custa", porque preço não pode aparecer, veja `regras-cfo.md`).
- "Marque alguém que adia ir ao dentista 😅" (leve, sem constranger ninguém).
- CTA de envio: "Manda para quem está pensando em fazer implante."

## 6. Perfil (converte visita em agendamento)
Recomendações para a equipe aplicar no app (o Claude não altera o perfil):
- **Nome (campo pesquisável):** `Precision Odonto | Dentista em São José` (o campo "Nome" pesa na busca, diferente do @).
- **Bio sugerida:**
  ```
  🦷 Implantes · Próteses · Ortodontia · Canal · Clínico geral
  📍 Kobrasol · São José/SC
  ✨ Sorrisos com excelência, cuidados com precisão.
  📲 Agende pelo WhatsApp 👇
  ```
- **Link:** WhatsApp direto (`wa.me/5548996720097`) ou uma página de links.
- **Destaques:** Implantes · Tratamentos · Equipe · Localização · Dúvidas.
- **Categoria:** Dentista. Conta **profissional** (necessária para programar e ver estatísticas).
- Post fixado: os 3 melhores posts de implante.

## 7. Programar e publicar
Duas formas (explique as duas e deixe a pessoa escolher):

**A) Meta Business Suite (oficial, grátis, Instagram + Facebook juntos)**
business.facebook.com → Planejador → Criar publicação → marcar Instagram e Facebook → subir as imagens (carrossel na ordem) → colar a legenda → texto alternativo e localização → seta do botão azul → Programar.

**B) Pelo Claude, com Picsart** (se o conector do Picsart estiver disponível)
1. `picsart_social_accounts` → ver se o Instagram está conectado; se não, `picsart_social_connect` com `["instagram"]` (a pessoa faz login numa aba nova).
2. Subir as artes com `picsart_upload_local_files` (usa armazenamento da conta Picsart; avise antes).
3. Para cada post, `picsart_social_post_preview` com as imagens na ordem, a legenda, `platforms: ["instagram"]`, `scheduledFor` (ISO, ex. `2026-12-01T18:30:00-03:00`) e `timezone: "America/Sao_Paulo"`.
4. **Quem confirma é a pessoa**, clicando em "Programar" na prévia. Nada é publicado sem esse clique.
5. Facebook: o Picsart não publica no Facebook. Oriente a ativar no Instagram **Central de Contas → Compartilhamento entre perfis → Facebook**.

## 8. Medir (Insights do Instagram, mensal)
Olhe no app em Painel profissional → Insights. Anote numa tabela simples por post:
- **Alcance de não seguidores** (está atraindo gente nova?)
- **Salvamentos e envios** (o conteúdo é útil?)
- **Visitas ao perfil e cliques no WhatsApp** (está gerando agendamento?)
- Bastante alcance e pouca visita ao perfil → melhorar gancho e CTA. Bastante visita e pouco clique → melhorar bio e link.
Ao montar o calendário do mês seguinte, repita os temas que mais geraram envios e cliques.

## 9. Não fazer
- Comprar seguidores ou curtidas, ou entrar em "grupos de engajamento".
- Repostar vídeo do TikTok com marca d'água (o Instagram reduz o alcance).
- Mais de 5 hashtags, ou #fyp, #viral, #explore.
- Prometer viralização ou número de seguidores.
