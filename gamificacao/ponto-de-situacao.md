# Ponto de situação — jogo narrativo «NOME DO JOGO»

**UC:** Gamificação e Narrativas Interativas (TDW, ESMAD / Politécnico do Porto)
**Tema:** jogo pedagógico de escolhas sobre a vida académica e a saúde mental no 1.º semestre da universidade
**Atualizado a:** 21/12/2026
**Próxima entrega:** Parte B do GDD, a **3/01/2027**

---

## 1. Regras de trabalho combinadas

- O texto final do GDD é escrito pelo grupo. O Claude ajuda a compreender e a rever, mas não escreve a narrativa nem inventa capítulos, eventos ou o nome do jogo (que fica como «NOME DO JOGO»).
- O código segue **só a matéria dada em DWFE**: Vue 3 com **Options API** (`data`, `computed`, `methods`, `props`, `emits`), sem `<script setup>`, `ref()` ou `reactive()`. Pinia com Options Store.
- No **Figma** só se executa alguma coisa depois de uma ordem explícita («AVANÇA», «faz», «aplica»), um ecrã de cada vez.
- **Cores**: mostra-se sempre uma proposta antes de as aplicar.
- Não há personalização de avatar.
- Não se apaga nem altera trabalho dos colegas.

---

## 2. Decisões aprovadas

### A partir do feedback do professor à 1.ª fase do GDD (14/12/2026)

- **4 indicadores**: energia, pressão acumulada, preparação académica e apoio social. O professor usa «apoio social ≥ 40» como exemplo de condição.
- **Diário do Percurso** e **«Onde procurar apoio»** são ícones na barra superior. O apoio está **sempre acessível**, seja qual for o valor dos indicadores.
- **Botão de escolha**: suporta 2 a 4 opções e tem uma variante **Bloqueada**, visível e com uma explicação neutra.
- **Dica** é um elemento separado das escolhas. As dicas mudam conforme o perfil Hexad, mas as opções não mudam.
- A **barra superior** mostra o capítulo e a semana.

### Vista e cenários

- **Vista de cima** (*top-down*), decidida pelo grupo.
- **Cenas fixas**, sem o jogador se mover. O GDD não fala de movimento.
- Os cenários são **um componente reutilizável**, e não um ecrã por local.

### Estilo visual (aprovado a 21/12/2026)

- Uma **moldura em *pixel art*** é a base de **todos os quadros** do projeto.
- **Cores aprovadas:**

| Uso | Cor |
|---|---|
| Interior do quadro | `#50364F` |
| Texto | `#F5E6D3` (creme). Contraste de 8,7:1 sobre o interior |
| Botão escolhido ou com o rato por cima | fundo `#F09467` e texto `#1B0835`. Contraste de 8,1:1 |
| Contorno, e escurecimento do fundo a 60% | `#1B0835` |
| Barra de progresso | `#F09467` |

- **Letra:** Pixelify Sans, carregada do Google Fonts no `index.html`.

---

## 3. Figma (ficheiro «Interface»)

- Página **«Assets»**, com as imagens dos cenários: Sala, Entrada, Quarto, Convívio, Cantina e Serviços.
- Componente **`Cenário`** no Design System, com a propriedade `Local`, que tem uma variante por local.
- Frame de documentação **«Componentes — Cenário»**.
- Ainda **não** foram feitos: o ecrã de Narrativa e a moldura *pixel art* no Design System.

---

## 4. Código (`gamificacao/`)

### Estrutura atual

```
public/assets/
  cenarios/   Cantina.png, Convivio.png, Patio.png, Quarto.png, Sala_aula.png, Servicos.png
  ui/         quadro.png  (moldura 86×67 px, cantos de 14 px)
  avatares/   (vazia)
src/
  components/ Background.vue, Quadro.vue, CaixaDialogo.vue
  views/      MenuView.vue, HexadView.vue, HexadResultadoView.vue
  stores/     hexad.js, jogo.js
  data/       cenas.js, perguntasHexad.js, personagens.js
  router/     index.js
```

### O que está feito e testado no browser

**Base do projeto**
- Todo o código foi convertido para **Options API**, e os imports usam o atalho `@/`.
- O **Pinia** guarda o progresso no `localStorage` com o plugin `pinia-plugin-persistedstate` (`persist: true`). Se a página recarregar, o questionário continua onde estava.

**Questionário Hexad (completo)**
- 8 perguntas de cenário, inspiradas no modelo Hexad de Marczewski. **Não** é a escala validada.
- Cada opção soma 1 ponto a um perfil. Os perfis são Achiever, Free Spirit, Socializer, Philanthropist, Player e Skiller.
- O resultado mostra o perfil dominante e o secundário, e há «Ver mais dados», que abre os pontos de todos os perfis.
- A rota do resultado está protegida: se o questionário não estiver terminado, manda o jogador para o questionário.
- Botões «Pergunta anterior», «Repetir o questionário» e «Voltar ao menu».

**Componentes visuais**
- **`Background.vue`**: recebe o prop `cenario`, por exemplo `"Sala_aula"`, e mostra a imagem `public/assets/cenarios/<cenario>.png` como fundo do ecrã todo. Tem um prop opcional `escurecer`, que põe uma camada roxa-escura a 60% com uma animação suave. O conteúdo entra pelo `<slot/>`.
- **`Quadro.vue`**: a moldura *pixel art*, feita com `border-image` em 9 partes (cantos de 14 px, desenhados 3× maiores). O conteúdo também entra pelo `<slot/>`.
- O padrão usado nos ecrãs é **`Background` por fora e `Quadro` por dentro**.

**Ecrãs**
- **Menu, questionário e resultado**: todos têm o fundo da sala de aula, o quadro centrado na vertical e na horizontal, e a letra Pixelify.
- **Questionário**: o fundo escurece enquanto se responde. O quadro tem **sempre o mesmo tamanho**: as 8 perguntas ficam empilhadas na mesma célula de grelha, e só a atual está visível (`visibility: hidden` nas outras). Por isso os botões não saltam de sítio debaixo do rato.

**Organização**
- O CSS de todos os componentes foi reformatado: uma propriedade por linha e uma linha em branco entre regras.

### O que existe mas ainda não aparece no jogo

- **`cenas.js`**: tem 4 cenas de exemplo (`convite`, `cantina`, `servicos`, `diaSeguinte`). Só a `convite` tem `cenario`. O `dialogo` da `diaSeguinte` é um objeto, com uma frase diferente para cada escolha anterior, mas a `CaixaDialogo` espera texto, e isso **vai dar erro**.
- **`jogo.js`** (store do jogo): ainda tem **3 indicadores** (energia, pressao e felicidade) em vez dos 4 aprovados. Tem também um estado `ecra` que o router já substitui. Ainda não é usada em nenhum ecrã.
- **`CaixaDialogo.vue`**: ainda tem o estilo antigo, em azul e branco.
- **Não existe ainda a vista do jogo** (`JogoView.vue`) nem a rota `/jogo`.

---

## 5. Git

- O trabalho está no ramo **`main`**, já enviado para o GitHub.
- Últimos commits: «Mudanças na main para o pinia», «Imagens de fundo» e «Mudança do questionário hexad».
- O ramo `refactor/options-api` também existe no GitHub, mas já foi juntado ao `main` e pode ser apagado.
- **Lembrar o grupo** de fazer `git pull` antes de continuar, porque a conversão para Options API mudou vários ficheiros.

---

## 6. O que falta

### Prioridade 1 — A narrativa (é o grupo que a escreve)

Sem a narrativa o jogo não pode avançar: o código já está preparado para mostrar cenas, mas ainda não há cenas reais para mostrar.

**O que o grupo precisa de definir:**
- Os capítulos e as semanas do 1.º semestre, e o que acontece em cada um.
- Os episódios ou cenas de cada capítulo: o local, as personagens, o texto e as escolhas.
- Os **efeitos de cada escolha** nos 4 indicadores.
- As **condições de bloqueio**, por exemplo «precisa de apoio social ≥ 40», e o texto neutro que explica cada bloqueio.
- As **dicas por perfil Hexad**: a mesma cena com dicas diferentes, mas com as mesmas opções.
- O que entra no **Diário do Percurso**.
- A **regra de repetição de episódios**: repetir substitui a escolha anterior, ou é uma simulação à parte?

**Pontos do feedback do professor a cobrir na narrativa:**
- A semana de sobrecarga, com as escolhas aceitar, recusar ou renegociar.
- A meta, com o exemplo de 75%.
- A diferença entre consultar o cartão e indicar algo de forma autónoma.
- O mesmo episódio com dois perfis dominantes diferentes: mudam as dicas, não as opções.
- O apoio social ≥ 40 depende da semana anterior.
- Com apoio social baixo, o jogador tem na mesma de conseguir descobrir os recursos de ajuda.

**Formato que o código espera para cada cena** (para o grupo escrever já neste formato, ou numa tabela que depois se passa para código):

```js
idDaCena: {
  id: 'idDaCena',
  capitulo: 1,
  semana: 1,                    // a acrescentar
  local: 'Nome do local',
  cenario: 'Sala_aula',         // nome do ficheiro em public/assets/cenarios, sem .png
  personagem: 'mariana',        // ou null
  dialogo: 'Texto da cena.',
  opcoes: [
    {
      id: 'idDaOpcao',
      texto: 'Texto do botão',
      proximaCena: 'outraCena',
      efeitos: {
        indicadores: { energia: -5, pressao: 4, preparacao: 0, apoioSocial: 2 },
      },
      // a acrescentar: condição de bloqueio e o texto que a explica
    },
  ],
  // a acrescentar: dicas por perfil Hexad
}
```

### Prioridade 2 — Código para mostrar a narrativa

1. Preparar o `cenas.js`: acrescentar `cenario` às cenas e corrigir o `dialogo` da `diaSeguinte`.
2. Atualizar a store `jogo.js` para os 4 indicadores e retirar o `ecra`.
3. Criar a `JogoView.vue` e a rota `/jogo`, com o `Background` do cenário da cena atual e o `Quadro` com o diálogo e as escolhas.
4. Passar a `CaixaDialogo` para o `Quadro` e para as cores novas.
5. Fazer a barra superior: capítulo, semana, os 4 indicadores, o Diário e «Onde procurar apoio».
6. Fazer os botões de escolha com a variante Bloqueada e o elemento Dica.

### Testes pedidos pelo professor

- Confirmar que o progresso fica guardado no `localStorage`.
- Testar o apoio social com **39** e com **40**.
- Repetir uma escolha e confirmar que o resultado se mantém coerente.
- Fechar e voltar a abrir a aplicação, e confirmar que o estado continua igual.

### Outros pendentes

- **Figma** (só com «AVANÇA»): o ecrã de Narrativa e a moldura *pixel art* no Design System.
- **Proposta de cor** para a barra de Pressão.
- **Imagens**: arranjar versões de maior resolução dos cenários, os *sprites* e retratos das personagens, e decidir se a protagonista aparece e se muda com o género.
- **Créditos**: indicar de onde vem o PNG da moldura (pacote e autor) e as imagens dos cenários.
- Decidir a opção A, B ou C do questionário Hexad, e a opção C do Capítulo 1.
- Ver no grupo se o menu fica com a sala de aula de fundo.
- Arrumar no computador: ficou uma pasta `node_modules` perdida na pasta pessoal (`~`), de um `npm install` feito no sítio errado.
