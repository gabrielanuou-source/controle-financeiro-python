---
name: posts-precision
description: Cria posts completos para as redes sociais da Precision Centro Odontológico (Instagram, Facebook, Stories, Reels, carrossel e WhatsApp Status) — ideia, texto da arte, legenda, hashtags, chamada para ação e, quando pedido, a arte pronta em PNG. Já respeita as regras de publicidade do Código de Ética Odontológica (CFO). Use esta skill SEMPRE que alguém pedir post, legenda, carrossel, story, roteiro de reels, calendário de conteúdo, arte, campanha ou data comemorativa para a Precision, para a clínica odontológica ou para "o Instagram da clínica" — mesmo que a pessoa não diga a palavra "post".
---

# Posts — Precision Centro Odontológico

Esta skill transforma um pedido curto ("faz um post sobre clareamento", "preciso de conteúdo pro Dia das Mães", "calendário de dezembro") em conteúdo pronto para publicar, no tom da clínica e dentro das regras de publicidade odontológica.

Quem usa é a equipe da clínica (gerência/recepção), não uma agência. Por isso: entregue tudo pronto para copiar e colar, sem jargão de marketing, e com um exemplo concreto em vez de teoria.

## Antes de escrever

1. **Leia `references/perfil-marca.md`.** Lá estão serviços, tom de voz, público, cores, @, endereço e o responsável técnico. Se um campo ainda estiver como `[PREENCHER]`, use um marcador visível no texto (ex.: `[CRO do RT]`) em vez de inventar — dado errado em post de clínica gera problema no CRO e perda de confiança.
2. **Leia `references/regras-cfo.md`** sempre que o post falar de tratamento, resultado, preço, condição de pagamento, antes/depois ou depoimento. São as regras que mais derrubam posts de clínica.
3. **Leia `references/instagram.md`** — como o algoritmo distribui, SEO da legenda, limite de 5 hashtags, formatos, perfil, como programar (Meta Business Suite ou Picsart) e como medir.
4. Se o pedido for vago, **não trave com perguntas**: escolha o formato mais adequado (veja `references/formatos.md`), faça e diga em uma linha o que assumiu. Pergunte só quando faltar algo que muda o post inteiro (ex.: "qual dentista vai aparecer no vídeo?").

## O que entregar (formato padrão)

Use exatamente esta estrutura, para a equipe se acostumar a achar cada parte no mesmo lugar:

```
## 📌 Post: <tema> — <formato> (<rede>)

**Objetivo:** <educar | gerar agendamento | engajar | institucional | data comemorativa>

### Texto da arte
<o que vai escrito na imagem; para carrossel, um bloco por slide: "Slide 1 — ...">

### Legenda
<legenda pronta, com quebras de linha, emojis com moderação e CTA no final>

### Hashtags
<exatamente 5: 2 de tema + 2 locais + #PrecisionOdonto — o Instagram não aceita mais que 5>

### Sugestão visual
<foto/vídeo a usar ou produzir; enquadramento; o que evitar>

### Texto alternativo + localização
<descrição da arte com a palavra-chave · marcar "Precision Centro Odontológico">

### ✅ Checagem CFO
<2–4 linhas: o que foi conferido e qualquer ponto de atenção>
```

Para **reels/vídeo**, troque "Texto da arte" por **Roteiro** em cenas curtas (`Cena 1 (0–3s): ...`), com o gancho nos 3 primeiros segundos e o texto que aparece na tela.

Para **calendário** (semana/mês), entregue primeiro uma tabela `Data | Tema | Formato | Objetivo` e depois os posts completos, um a um. Varie os pilares (veja abaixo) — um feed só de "agende já" cansa e perde alcance.

## Pilares de conteúdo

Distribua o conteúdo entre estes pilares (proporção aproximada num mês):

| Pilar | % | Exemplos |
|---|---|---|
| Educação / dúvidas de paciente | 40% | "Clareamento deixa o dente sensível?", mitos e verdades, como escovar |
| Bastidores e equipe | 20% | apresentação de dentista, esterilização, dia a dia da recepção |
| Prova social (com autorização) | 15% | depoimento, antes/depois dentro da regra |
| Institucional / estrutura | 15% | equipamentos, conforto, localização, horários |
| Datas e engajamento | 10% | Dia do Dentista (25/10), Dia das Mães, enquetes, caixinha de perguntas |

**Reels:** inclua pelo menos 1 Reel por semana (de preferência sobre implante) — é o formato que leva a clínica para quem ainda não a conhece. Veja `references/instagram.md` §2.

## Tom de voz

- Acolhedor, seguro e claro — como a recepção atende bem ao telefone.
- Fala com "você". Frases curtas. Explica termo técnico na primeira vez ("faceta — uma lâmina fininha colada na frente do dente").
- Gera confiança, nunca medo: nada de imagens chocantes ou "se não tratar, vai perder o dente!".
- Emojis: 2 a 5 por legenda, ligados ao tema (🦷 ✨ 😁 📅 📍). Sem exagero.

## Legenda — como montar

1. **Gancho + palavra-chave na 1ª linha** (é o que aparece antes do "mais" e o que a busca do Instagram mais pesa): pergunta ou fato curioso que já cite o tema como o paciente pesquisa — "implante dentário", "dentista em São José", "Kobrasol". Ex.: *"Sabia que o fio dental limpa 40% da superfície do dente que a escova não alcança?"*
2. **Corpo**: 3–6 linhas curtas com a informação útil.
3. **CTA**: uma ação só e clara — "Agende sua avaliação pelo WhatsApp (link na bio) 📲", "Salva pra lembrar depois", "Conta aqui nos comentários".
4. **Rodapé obrigatório** (regra do CFO): nome da clínica + responsável técnico + CRO. Pegue de `perfil-marca.md`.

## Arte pronta (PNG)

A identidade visual da Precision é cinza + branco, minimalista e chique: título curto em serifa fina, uma palavra em *itálico*, no máximo 1–2 linhas de apoio. Resista à tentação de encher a arte — a explicação vai na legenda.

Para um calendário ou vários posts, monte um `posts.json` e gere tudo de uma vez:

```bash
node <pasta-da-skill>/scripts/gerar_arte.js --lote posts.json --pasta ./artes
```

```json
{ "posts": [ { "id": "01-implante", "estilo": "escuro", "formato": "feed",
  "slides": [ {"tipo":"capa","tag":"Implantes","titulo":"Perdeu um dente?
Existe solução *fixa*."},
              {"tipo":"conteudo","num":"01","titulo":"O implante substitui a *raiz*","texto":"Frase curta de apoio."},
              {"tipo":"cta","titulo":"Agende sua *avaliação*"} ] } ] }
```

- `tipo`: `capa` (tag + título), `conteudo` (número + título + apoio), `frase` (frase de impacto), `cta` (logo grande + WhatsApp + endereço — use como último slide de carrossel).
- `estilo`: `escuro` (fundo cinza) ou `claro` (off-white). Alterne no calendário.
- `formato`: `feed` (1080×1350), `quadrado` ou `story` (1080×1920).
- Uma arte avulsa: `--titulo "..." --texto "..." --tag "..." --estilo claro --saida arte.png`.
- Cores, fontes, logos e contatos ficam em `assets/marca.json`. Quando o RT/CRO for informado, preencha `rt_cro` lá para ele aparecer no rodapé das artes.
- O script avisa "TEXTO ESTOUROU" se não couber. Depois de gerar, monte uma folha de amostra e olhe as imagens antes de entregar.

Para calendário, entregue também um `CALENDARIO.md` com tabela (data, horário, especialidade, formato, arquivo), as legendas completas e o passo a passo de programação no Meta Business Suite. Confira se o texto combina com a data de publicação (ex.: post de 31/12 não diz "o ano chegou").



### ⭐ Estilo padrão para artes com imagem: `"estilo": "pro"`
Aprovado pela clínica (referência: posts de clínicas de alto padrão). **Use este por padrão** sempre que a arte tiver imagem:
fundo branco/claro, imagem com **cores originais** (nunca preto e branco nem véu escuro), título em Montserrat fino com a
palavra-chave entre `*asteriscos*` grande e em negrito na cor da marca, botão preenchido cinza, ícones, etiquetas,
curvas e pontinhos decorativos em cinza, barra inferior com RT/CRO e WhatsApp. O cinza da marca vai **só em textos e detalhes**.

Layouts (`"layout"`): `lado` (imagem à direita, texto + lista + botão à esquerda) · `etiquetas` (título centralizado + etiquetas sobre a imagem)
· `moldura` (foto real em moldura arredondada — ideal para fotos de celular) · `cta` (logo + "Agende sua *avaliação*" + WhatsApp).
Títulos curtos: até ~20 caracteres antes da palavra destacada. Exemplo completo: `conteudo/artes-pro/posts.json`.

### Artes "premium" com imagem (versão anterior) (estilo dos posts de referência)
Tipo `destaque`: foto ou render 3D ocupando a arte, com véu degradê na cor da marca para o texto ficar legível, lista de benefícios com ícones, botão "Agende" e etiquetas sobre a imagem.

```json
{"tipo":"destaque","imagem":"../imagens/implante-3d.jpg","veu":"esquerda","foco":"70% center",
 "tag":"Implante dentário","titulo":"Volte a *sorrir* com confiança.",
 "lista":[{"icone":"dente","texto":"Mais segurança para mastigar"},{"icone":"sorriso","texto":"Aparência natural"}],
 "botao":"Agende sua *avaliação*",
 "etiquetas":[{"texto":"Preserva o osso","x":30,"y":63}]}
```
- `veu`: `esquerda` (texto à esquerda), `baixo`, `cima` ou `nenhum`. `posicao`: `topo`/`centro`/`base` para forçar onde fica o texto.
- Ícones: `dente`, `sorriso`, `escudo`, `check`, `relogio`, `osso`, `calendario`.
- `imagem` é relativa à pasta do posts.json. Use imagem em alta resolução (mín. 1080 px de largura); miniatura fica borrada.
- Imagens: renders 3D de dente/implante gerados por IA são ok (ilustrativos). **Foto de consultório, equipe ou paciente deve ser real da Precision** — imagem de IA apresentada como "nossa clínica" engana o paciente (e o Instagram marca conteúdo de IA). Nunca use foto de IA como "antes e depois".
- Gerar imagem pelo Canva (`generate-image`): ele não libera o arquivo em alta por aqui — peça para a pessoa abrir o link "Open generated image", baixar e enviar o arquivo.

Para artes mais elaboradas (com foto, logo real, várias camadas), sugira montar no Canva usando o texto desta skill; se o conector do Canva estiver disponível, ofereça criar por lá.

## Exemplo completo

**Pedido:** "faz um post sobre a importância da limpeza a cada 6 meses"

## 📌 Post: Limpeza a cada 6 meses — Carrossel (Instagram)

**Objetivo:** educar e gerar agendamento

### Texto da arte
- **Slide 1 —** Faz quanto tempo da sua última limpeza? 🦷
- **Slide 2 —** Mesmo escovando bem, forma-se tártaro: uma placa endurecida que a escova não remove.
- **Slide 3 —** A limpeza profissional remove o tártaro, previne gengivite e mau hálito.
- **Slide 4 —** Na consulta o dentista também confere cáries no início, quando o tratamento é mais simples.
- **Slide 5 —** Recomendação geral: a cada 6 meses (ou no intervalo que seu dentista indicar). 📅

### Legenda
Faz quanto tempo da sua última limpeza dental? 🤔

Mesmo com escovação caprichada, o tártaro se forma — e só sai com limpeza profissional.

Além de deixar o sorriso mais bonito ✨, a consulta de rotina ajuda a identificar problemas logo no começo.

📲 Agende sua avaliação pelo WhatsApp — link na bio.

Precision Centro Odontológico | RT: Dyrceu Werlich – CRO-SC 6912

### Hashtags
#limpezadental #prevencao #dentistasaojose #kobrasol #PrecisionOdonto

### Sugestão visual
Fundo na cor principal da marca, texto grande; no slide 3, foto real do consultório (sem paciente identificável).

### ✅ Checagem CFO
Sem preço, promoção ou promessa de resultado. "A cada 6 meses" vem acompanhado de "ou conforme indicação do dentista". Rodapé com RT e CRO presente.
