import { defineStore } from 'pinia'
import { cenas } from '../data/cenas'

export const useJogoStore = defineStore('jogo', {
  state: () => ({
    iniciado: false,
    ecra: 'menu',
    jogador: { nome: '', idade: null, genero: '' },
    capitulo: 1,
    cenaAtual: 'convite',
    indicadores: { energia: 80, pressao: 25, felicidade: 70 },
    decisoes: {},
    relacoes: { mariana: 0, tiago: 0 },
    mensagensLidas: [],
  }),
  actions: {
    comecar(dados) {
      this.$reset()
      this.jogador = {
        nome: String(dados.nome).trim(),
        idade: Number(dados.idade),
        genero: String(dados.genero),
      }
      this.iniciado = true
      this.ecra = 'jogo'
    },
    continuar() {
      if (this.iniciado) this.ecra = 'jogo'
    },
    voltarAoMenu() {
      this.ecra = 'menu'
    },
    escolher(opcao) {
      // Só aceitamos uma escolha válida da cena atual.
      const cena = cenas[this.cenaAtual]
      const escolha = cena?.opcoes?.find((item) => item.id === opcao?.id)
      if (!escolha || !cenas[escolha.proximaCena]) return

      const indicadores = escolha.efeitos?.indicadores || {}
      for (const [nome, diferenca] of Object.entries(indicadores)) {
        if (!(nome in this.indicadores)) continue
        const valor = this.indicadores[nome] + diferenca
        this.indicadores[nome] = Math.max(0, Math.min(100, valor))
      }

      const relacoes = escolha.efeitos?.relacoes || {}
      for (const [nome, diferenca] of Object.entries(relacoes)) {
        if (nome in this.relacoes) this.relacoes[nome] += diferenca
      }

      if (escolha.registo) this.decisoes[escolha.registo] = escolha.id
      this.cenaAtual = escolha.proximaCena
      this.capitulo = cenas[this.cenaAtual].capitulo
    },
  },
  persist: true,
})
