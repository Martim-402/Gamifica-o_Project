import { defineStore } from 'pinia'
import { perfis, perguntas } from '../data/perguntasHexad'

// Store separada da do jogo: o perfil descreve o jogador e não a personagem,
// por isso não é apagado quando se começa uma partida nova.
export const useHexadStore = defineStore('hexad', {
  state: () => ({
    indice: 0, // pergunta que está a ser mostrada
    respostas: {}, // { idDaPergunta: idDoPerfil }
    concluido: false,
  }),
  getters: {
    totalPerguntas: () => perguntas.length,

    pontuacoes: (state) => {
      const pontos = Object.fromEntries(perfis.map((perfil) => [perfil.id, 0]))
      for (const perfilId of Object.values(state.respostas)) {
        if (perfilId in pontos) pontos[perfilId]++
      }
      return pontos
    },

    // Perfis do mais pontuado para o menos pontuado.
    // Empate: ganha o perfil escolhido na pergunta mais recente.
    ranking(state) {
      const ultimaPergunta = {}
      perguntas.forEach((pergunta, i) => {
        const perfilId = state.respostas[pergunta.id]
        if (perfilId) ultimaPergunta[perfilId] = i
      })
      return perfis
        .map((perfil) => ({
          ...perfil,
          pontos: this.pontuacoes[perfil.id],
          ultima: ultimaPergunta[perfil.id] ?? -1,
        }))
        .sort((a, b) => b.pontos - a.pontos || b.ultima - a.ultima)
    },

    perfilDominante() {
      const perfil = this.ranking[0]
      return perfil && perfil.pontos > 0 ? perfil : null
    },

    perfilSecundario() {
      const perfil = this.ranking[1]
      return perfil && perfil.pontos > 0 ? perfil : null
    },
  },
  actions: {
    responder(perguntaId, perfilId) {
      // Só aceitamos uma opção que exista nessa pergunta.
      const pergunta = perguntas.find((item) => item.id === perguntaId)
      if (!pergunta?.opcoes.some((opcao) => opcao.perfil === perfilId)) return

      this.respostas[perguntaId] = perfilId

      const posicao = perguntas.indexOf(pergunta)
      if (posicao < perguntas.length - 1) {
        this.indice = posicao + 1
      } else {
        this.concluido = perguntas.every((item) => this.respostas[item.id])
      }
    },
    anterior() {
      if (this.indice > 0) this.indice--
    },
    reiniciar() {
      this.$reset()
    },
  },
  persist: true,
})
