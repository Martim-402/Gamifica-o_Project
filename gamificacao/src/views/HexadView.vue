<template>
  <Background cenario="Sala_aula" escurecer>
  <main class="pagina">
    <Quadro class="cartao">
      <template v-if="hexad.aDesempatar">
        <p class="progresso">Pergunta de desempate</p>
        <progress :value="1" :max="1" aria-label="Progresso do questionário" />
      </template>
      <template v-else>
        <p class="progresso">Pergunta {{ hexad.indice + 1 }} de {{ hexad.totalPerguntas }}</p>
        <progress :value="hexad.indice + 1" :max="hexad.totalPerguntas" aria-label="Progresso do questionário" />
      </template>

      <!-- Todas as perguntas ficam empilhadas no mesmo sítio e só a atual se vê.
           Assim o quadro tem sempre o tamanho da pergunta maior e não muda. -->
      <div class="perguntas">
        <div
          v-for="(p, i) in perguntas"
          :key="p.id"
          class="pergunta"
          :class="{ atual: !hexad.aDesempatar && i === hexad.indice }"
        >
          <h1>{{ p.texto }}</h1>
          <div class="opcoes">
            <button
              v-for="opcao in p.opcoes"
              :key="p.id + '-' + opcao.perfil"
              type="button"
              :class="{ escolhida: hexad.respostas[p.id] === opcao.perfil }"
              :aria-pressed="hexad.respostas[p.id] === opcao.perfil"
              @click="escolher(opcao)"
            >
              {{ opcao.texto }}
            </button>
          </div>
        </div>

        <!-- Pergunta de desempate: só existe quando há empate no perfil dominante. -->
        <div v-if="hexad.aDesempatar" class="pergunta atual">
          <p class="aviso">
            Ficaste empatado entre <strong>{{ nomesEmpatados }}</strong>. Responde a mais esta pergunta para
            desempatar.
          </p>
          <h1>{{ hexad.perguntaDesempate.texto }}</h1>
          <div class="opcoes">
            <button
              v-for="opcao in hexad.perguntaDesempate.opcoes"
              :key="'desempate-' + opcao.perfil"
              type="button"
              :class="{ escolhida: hexad.desempate === opcao.perfil }"
              :aria-pressed="hexad.desempate === opcao.perfil"
              @click="escolher(opcao)"
            >
              {{ opcao.texto }}
            </button>
          </div>
        </div>
      </div>

      <nav class="navegacao">
        <!-- Na 1.ª pergunta o botão fica invisível mas ocupa o mesmo espaço -->
        <button :class="{ escondido: hexad.indice === 0 && !hexad.aDesempatar }" type="button" @click="hexad.anterior()">← Pergunta anterior</button>
        <RouterLink :to="{ name: 'menu' }">Voltar ao menu</RouterLink>
      </nav>
    </Quadro>
  </main>
  </Background>
</template>

<script>
import { perguntas } from '@/data/perguntasHexad'
import { useHexadStore } from '@/stores/hexad'
import Quadro from '@/components/Quadro.vue'
import Background from '@/components/Background.vue'

export default {
  name: 'HexadView',
  components: { Quadro, Background },
  data() {
    return {
      hexad: useHexadStore(),
      perguntas,
    }
  },
  computed: {
    // A pergunta mostrada depende do índice guardado na store.
    pergunta() {
      return perguntas[this.hexad.indice]
    },
    // "A, B e C" com os nomes dos perfis empatados.
    nomesEmpatados() {
      const nomes = this.hexad.perfisEmpatados.map((perfil) => perfil.nome)
      return nomes.length > 1 ? `${nomes.slice(0, -1).join(', ')} e ${nomes.at(-1)}` : nomes[0]
    },
  },
  methods: {
    escolher(opcao) {
      if (this.hexad.aDesempatar) this.hexad.responderDesempate(opcao.perfil)
      else this.hexad.responder(this.pergunta.id, opcao.perfil)
      if (this.hexad.concluido) {
        this.$router.push({ name: 'hexad-resultado' })
      }
    },
  },
}
</script>

<style scoped>
.pagina {
  max-width: 640px;
  min-height: 100vh;
  box-sizing: border-box;
  margin: 0 auto;
  padding: 32px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.progresso {
  margin: 0 0 6px;
  font-weight: 600;
}

progress {
  width: 100%;
  margin-bottom: 16px;
  accent-color: #F09467;
}

.cartao {
  color: #F5E6D3;
  font-family: 'Pixelify Sans', system-ui, sans-serif;
}

.cartao h1 {
  margin: 0 0 20px;
  font-size: 1.25rem;
  line-height: 1.5;
  font-weight: 600;
}

.aviso {
  margin: 0 0 14px;
  padding: 10px 14px;
  border: 2px dashed #F09467;
  line-height: 1.5;
}

.perguntas {
  display: grid;
}

.pergunta {
  grid-area: 1 / 1;
  visibility: hidden;
}

.pergunta.atual {
  visibility: visible;
}

.opcoes {
  display: grid;
  gap: 10px;
}

.opcoes button {
  padding: 12px 14px;
  border: 2px solid #F5E6D3;
  border-radius: 0;
  background: transparent;
  color: #F5E6D3;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.opcoes button:hover,
.opcoes button:focus-visible,
.opcoes .escolhida {
  background: #F09467;
  border-color: #F09467;
  color: #1B0835;
}

.navegacao {
  margin-top: 18px;
  display: flex;
  gap: 16px;
  align-items: center;
}

.navegacao button {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-decoration: underline;
  cursor: pointer;
}

.navegacao a {
  margin-left: auto;
  color: inherit;
}

.escondido {
  visibility: hidden;
}
</style>
