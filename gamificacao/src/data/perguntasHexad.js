// Questionário de perfil de jogador, inspirado no modelo Hexad (Marczewski).
// Não é a escala validada: são perguntas de cenário escritas para o jogo.
// Cada opção soma 1 ponto ao perfil indicado em "perfil".

export const perfis = [
  {
    id: 'achiever',
    nome: 'Achiever',
    descricao: 'Motiva-te superar desafios e ver o teu progresso. Gostas de objetivos claros e de terminar o que começas.',
  },
  {
    id: 'freeSpirit',
    nome: 'Free Spirit',
    descricao: 'Motiva-te a liberdade de escolher o teu caminho. Gostas de explorar e de descobrir as coisas por ti.',
  },
  {
    id: 'socializer',
    nome: 'Socializer',
    descricao: 'Motivam-te as relações com os outros. Gostas de trabalhar em grupo e de estar com as pessoas.',
  },
  {
    id: 'philanthropist',
    nome: 'Philanthropist',
    descricao: 'Motiva-te ajudar os outros e sentir que o que fazes tem significado.',
  },
  {
    id: 'player',
    nome: 'Player',
    descricao: 'Motivam-te as recompensas. Gostas de saber o que ganhas com cada esforço.',
  },
  {
    id: 'skiller',
    nome: 'Skiller',
    descricao: 'Motiva-te aprender e dominar novas competências. Gostas de ficar cada vez melhor naquilo que fazes.',
  },
]

export const perguntas = [
  {
    id: 'tarde-livre',
    texto: 'É a primeira semana de aulas e tens uma tarde livre. O que te apetece mais fazer?',
    opcoes: [
      { perfil: 'achiever', texto: 'Organizar o horário e definir objetivos para o semestre.' },
      { perfil: 'freeSpirit', texto: 'Explorar o campus e descobrir sítios que ninguém me mostrou.' },
      { perfil: 'socializer', texto: 'Juntar-me a um grupo da turma para lanchar.' },
      { perfil: 'philanthropist', texto: 'Ajudar um colega perdido a encontrar as salas.' },
      { perfil: 'player', texto: 'Entrar num desafio do núcleo de estudantes que dá prémios.' },
      { perfil: 'skiller', texto: 'Experimentar uma ferramenta nova que vamos usar nas aulas.' },
    ],
  },
  {
    id: 'trabalho-grupo',
    texto: 'Num trabalho de grupo, que papel preferes ter?',
    opcoes: [
      { perfil: 'achiever', texto: 'Garantir que o trabalho cumpre todos os critérios e fica o melhor possível.' },
      { perfil: 'freeSpirit', texto: 'Ter liberdade para fazer a minha parte à minha maneira.' },
      { perfil: 'socializer', texto: 'Manter o grupo unido e a comunicar.' },
      { perfil: 'philanthropist', texto: 'Ajudar quem está com mais dificuldades na sua parte.' },
      { perfil: 'player', texto: 'Ficar com a parte que conta mais para a nota.' },
      { perfil: 'skiller', texto: 'Ficar com a parte técnica mais difícil, para aprender.' },
    ],
  },
  {
    id: 'jogo-favorito',
    texto: 'Numa aplicação ou num jogo, o que te faz voltar?',
    opcoes: [
      { perfil: 'achiever', texto: 'Ver o meu progresso e completar tudo a 100%.' },
      { perfil: 'freeSpirit', texto: 'Descobrir segredos e caminhos escondidos.' },
      { perfil: 'socializer', texto: 'Jogar ou conversar com outras pessoas.' },
      { perfil: 'philanthropist', texto: 'Poder ajudar outros jogadores.' },
      { perfil: 'player', texto: 'Ganhar pontos, recompensas e prémios.' },
      { perfil: 'skiller', texto: 'Ficar cada vez melhor a jogar.' },
    ],
  },
  {
    id: 'nota-teste',
    texto: 'Recebes a nota de um teste e não correu como esperavas. O que fazes primeiro?',
    opcoes: [
      { perfil: 'achiever', texto: 'Defino uma meta concreta para o próximo teste.' },
      { perfil: 'freeSpirit', texto: 'Experimento uma forma diferente de estudar.' },
      { perfil: 'socializer', texto: 'Falo com os colegas para saber como lhes correu.' },
      { perfil: 'philanthropist', texto: 'Ofereço-me para estudar com quem também teve dificuldades.' },
      { perfil: 'player', texto: 'Vejo se há trabalhos extra que contem para a nota.' },
      { perfil: 'skiller', texto: 'Treino os exercícios que falhei até os dominar.' },
    ],
  },
  {
    id: 'unidade-curricular',
    texto: 'O que mais te motiva numa unidade curricular?',
    opcoes: [
      { perfil: 'achiever', texto: 'Superar desafios exigentes.' },
      { perfil: 'freeSpirit', texto: 'Ter liberdade para escolher temas e projetos.' },
      { perfil: 'socializer', texto: 'Conhecer pessoas e trabalhar em equipa.' },
      { perfil: 'philanthropist', texto: 'Sentir que o que aprendo pode ajudar os outros.' },
      { perfil: 'player', texto: 'Saber exatamente o que tenho de fazer para ter boa nota.' },
      { perfil: 'skiller', texto: 'Aprender competências que vou usar no futuro.' },
    ],
  },
  {
    id: 'fim-de-semana',
    texto: 'Tens um fim de semana sem compromissos. Como o passas?',
    opcoes: [
      { perfil: 'achiever', texto: 'A riscar da lista as tarefas que andava a adiar.' },
      { perfil: 'freeSpirit', texto: 'A ir a um sítio onde nunca fui, sem plano.' },
      { perfil: 'socializer', texto: 'A jantar com amigos.' },
      { perfil: 'philanthropist', texto: 'A fazer voluntariado ou a ajudar a família.' },
      { perfil: 'player', texto: 'A participar num torneio ou competição.' },
      { perfil: 'skiller', texto: 'A dedicar-me a um hobby que quero dominar.' },
    ],
  },
  {
    id: 'evento-campus',
    texto: 'A universidade vai organizar um grande evento no campus. Como gostavas de participar?',
    opcoes: [
      { perfil: 'achiever', texto: 'Assumir uma tarefa exigente e levá-la até ao fim.' },
      { perfil: 'freeSpirit', texto: 'Criar uma atividade original, pensada por mim.' },
      { perfil: 'socializer', texto: 'Ir com amigos e conhecer pessoas novas.' },
      { perfil: 'philanthropist', texto: 'Ser voluntário no apoio aos participantes.' },
      { perfil: 'player', texto: 'Participar nos concursos para ganhar prémios.' },
      { perfil: 'skiller', texto: 'Inscrever-me nos workshops para aprender algo novo.' },
    ],
  },
  {
    id: 'fim-semestre',
    texto: 'Chegaste ao fim do semestre. O que te deixaria mais satisfeito?',
    opcoes: [
      { perfil: 'achiever', texto: 'Ter cumprido todos os objetivos que defini.' },
      { perfil: 'freeSpirit', texto: 'Ter seguido o meu próprio caminho.' },
      { perfil: 'socializer', texto: 'Ter feito bons amigos.' },
      { perfil: 'philanthropist', texto: 'Ter feito a diferença na vida de um colega.' },
      { perfil: 'player', texto: 'Ter ganho uma bolsa ou um prémio pelo meu esforço.' },
      { perfil: 'skiller', texto: 'Ter melhorado muito as minhas competências.' },
    ],
  },
]

// Só aparece quando há empate no perfil dominante.
// Mostram-se apenas as opções dos perfis empatados.
export const perguntaDesempate = {
  id: 'desempate',
  texto: 'Tens uma hora livre antes da última aula do dia. Em que a usas?',
  opcoes: [
    { perfil: 'achiever', texto: 'A adiantar o trabalho que tenho de entregar.' },
    { perfil: 'freeSpirit', texto: 'A passear por uma parte do campus que ainda não conheço.' },
    { perfil: 'socializer', texto: 'A conversar com os colegas no bar.' },
    { perfil: 'philanthropist', texto: 'A explicar a matéria a um colega que está com dúvidas.' },
    { perfil: 'player', texto: 'A completar um desafio da app da universidade que dá pontos.' },
    { perfil: 'skiller', texto: 'A praticar uma coisa que ainda não domino.' },
  ],
}
