<template>
  <main class="pagina">
    <p class="progresso">Pergunta {{ hexad.indice + 1 }} de {{ hexad.totalPerguntas }}</p>
    <progress :value="hexad.indice + 1" :max="hexad.totalPerguntas" aria-label="Progresso do questionário" />

    <section class="cartao">
      <h1>{{ pergunta.texto }}</h1>
      <div class="opcoes">
        <button
          v-for="opcao in pergunta.opcoes"
          :key="pergunta.id + '-' + opcao.perfil"
          type="button"
          :class="{ escolhida: hexad.respostas[pergunta.id] === opcao.perfil }"
          :aria-pressed="hexad.respostas[pergunta.id] === opcao.perfil"
          @click="escolher(opcao)"
        >
          {{ opcao.texto }}
        </button>
      </div>
    </section>

    <nav class="navegacao">
      <button v-if="hexad.indice > 0" type="button" @click="hexad.anterior()">← Pergunta anterior</button>
      <RouterLink :to="{ name: 'menu' }">Voltar ao menu</RouterLink>
    </nav>
  </main>
</template>

<script>
import { perguntas } from '@/data/perguntasHexad'
import { useHexadStore } from '@/stores/hexad'

export default {
  name: 'HexadView',
  data() {
    return {
      hexad: useHexadStore(),
    }
  },
  computed: {
    // A pergunta mostrada depende do índice guardado na store.
    pergunta() {
      return perguntas[this.hexad.indice]
    },
  },
  methods: {
    escolher(opcao) {
      const ultima = this.hexad.indice === this.hexad.totalPerguntas - 1
      this.hexad.responder(this.pergunta.id, opcao.perfil)
      if (ultima && this.hexad.concluido) {
        this.$router.push({ name: 'hexad-resultado' })
      }
    },
  },
}
</script>

<style scoped>
.pagina { max-width: 640px; margin: 0 auto; padding: 32px 20px; color: #243b4a; font-family: system-ui, sans-serif; }
.progresso { margin: 0 0 6px; font-weight: 600; }
progress { width: 100%; accent-color: #243b4a; }
.cartao { margin: 20px 0; padding: 22px; background: #fffdf8; border: 3px solid #243b4a; border-radius: 12px; box-shadow: 6px 6px 0 #243b4a; }
.cartao h1 { margin: 0 0 20px; font-size: 1.25rem; line-height: 1.5; }
.opcoes { display: grid; gap: 10px; }
.opcoes button { padding: 13px 15px; border: 2px solid #243b4a; border-radius: 8px; background: #dcebe7; color: #243b4a; font: inherit; text-align: left; cursor: pointer; }
.opcoes button:hover, .opcoes button:focus-visible, .opcoes .escolhida { background: #e8b77b; }
.navegacao { display: flex; gap: 16px; align-items: center; }
.navegacao button { padding: 0; border: 0; background: none; color: inherit; font: inherit; text-decoration: underline; cursor: pointer; }
.navegacao a { margin-left: auto; color: inherit; }
</style>
