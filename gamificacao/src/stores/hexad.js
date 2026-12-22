import { defineStore } from 'pinia'
import { perfis, perguntas, perguntaDesempate } from '../data/perguntasHexad'

// Store separada da do jogo: o perfil descreve o jogador e não a personagem,
// por isso não é apagado quando se começa uma partida nova.
export const useHexadStore = defineStore('hexad', {
  state: () => ({
    indice: 0, // pergunta que está a ser mostrada
    respostas: {}, // { idDaPergunta: idDoPerfil }
    aDesempatar: false, // a mostrar a pergunta de desempate
    desempate: null, // perfil escolhido na pergunta de desempate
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

    respondeuTudo: (state) => perguntas.every((pergunta) => state.respostas[pergunta.id]),

    // Perfis com a pontuação mais alta (mais do que um = empate).
    perfisEmpatados() {
      const maximo = Math.max(...Object.values(this.pontuacoes))
      if (maximo === 0) return []
      return perfis.filter((perfil) => this.pontuacoes[perfil.id] === maximo)
    },

    // Há empate e ainda não foi resolvido com a pergunta de desempate.
    precisaDesempate() {
      return (
        this.perfisEmpatados.length > 1 &&
        !this.perfisEmpatados.some((perfil) => perfil.id === this.desempate)
      )
    },

    // A pergunta de desempate só com as opções dos perfis empatados.
    perguntaDesempate() {
      const empatados = this.perfisEmpatados.map((perfil) => perfil.id)
      return {
        ...perguntaDesempate,
        opcoes: perguntaDesempate.opcoes.filter((opcao) => empatados.includes(opcao.perfil)),
      }
    },

    // Perfis do mais pontuado para o menos pontuado.
    // Empate: fica à frente o perfil escolhido na pergunta de desempate.
    // Os pontos não mudam: o desempate só decide a ordem.
    ranking(state) {
      return perfis
        .map((perfil) => ({ ...perfil, pontos: this.pontuacoes[perfil.id] }))
        .sort(
          (a, b) =>
            b.pontos - a.pontos ||
            (b.id === state.desempate) - (a.id === state.desempate),
        )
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
      // As respostas mudaram: um desempate antigo pode já não fazer sentido.
      this.desempate = null
      this.concluido = false

      const posicao = perguntas.indexOf(pergunta)
      if (posicao < perguntas.length - 1) {
        this.indice = posicao + 1
      } else if (this.respondeuTudo) {
        this.aDesempatar = this.precisaDesempate
        this.concluido = !this.aDesempatar
      }
    },
    responderDesempate(perfilId) {
      // Só aceitamos um dos perfis empatados.
      if (!this.perfisEmpatados.some((perfil) => perfil.id === perfilId)) return
      this.desempate = perfilId
      this.aDesempatar = false
      this.concluido = true
    },
    anterior() {
      // Da pergunta de desempate volta-se à última pergunta.
      if (this.aDesempatar) this.aDesempatar = false
      else if (this.indice > 0) this.indice--
    },
    reiniciar() {
      this.$reset()
    },
  },
  persist: true,
})
