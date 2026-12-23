// Os dados narrativos estão separados do estado da partida.
// Os efeitos são valores provisórios e podem ser revistos no GDD.
export const cenas = {
  convite: {
    id: 'convite',
    capitulo: 1,
    local: 'Sala de aula',
    cenario:"Sala_aula",
    personagem: 'mariana',
    dialogo: 'Então, vens almoçar connosco? O Tiago também vai! Mas ouvi dizer que ainda tens de tratar da matrícula...',
    opcoes: [
      {
        id: 'almoco',
        texto: 'Ir almoçar com Mariana e Tiago',
        proximaCena: 'cantina',
        registo: 'primeiraEscolha',
        efeitos: {
          indicadores: { energia: -5, pressao: 4, felicidade: 8 },
          relacoes: { mariana: 1, tiago: 1 },
        },
      },
      {
        id: 'matricula',
        texto: 'Ir resolver a matrícula',
        proximaCena: 'servicos',
        registo: 'primeiraEscolha',
        efeitos: {
          indicadores: { energia: -3, pressao: -8, felicidade: -2 },
          relacoes: {},
        },
      },
    ],
  },
  cantina: {
    id: 'cantina',
    capitulo: 1,
    local: 'Cantina universitária',
    personagem: 'tiago',
    dialogo: 'Boa escolha! Há muito tempo para conhecer o campus. A Mariana guarda-nos uma mesa.',
    opcoes: [{ id: 'dia2', texto: 'Avançar para o dia seguinte', proximaCena: 'diaSeguinte' }],
  },
  servicos: {
    id: 'servicos',
    capitulo: 1,
    local: 'Serviços académicos',
    personagem: null,
    dialogo: 'Decides tratar primeiro da matrícula. A fila demora, mas sais com a situação resolvida.',
    opcoes: [{ id: 'dia2', texto: 'Avançar para o dia seguinte', proximaCena: 'diaSeguinte' }],
  },
  diaSeguinte: {
    id: 'diaSeguinte',
    capitulo: 1,
    local: 'Átrio da universidade · Dia seguinte',
    personagem: 'mariana',
    dialogo: {
      almoco: 'Ontem foi divertido! Hoje sentas-te connosco outra vez?',
      matricula: 'Ontem não conseguiste vir almoçar. Ficou tudo resolvido na matrícula?',
      default: 'Bom dia! Preparado para mais um dia?',
    },
    opcoes: [],
  },
}
