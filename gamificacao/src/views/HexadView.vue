<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { perguntas } from '../data/perguntasHexad'
import { useHexadStore } from '../stores/hexad'

const router = useRouter()
const hexad = useHexadStore()

const pergunta = computed(() =>
  hexad.aDesempatar ? hexad.perguntaDesempate : perguntas[hexad.indice],
)
const respostaAtual = computed(() =>
  hexad.aDesempatar ? hexad.desempate : hexad.respostas[pergunta.value.id],
)
const nomesEmpatados = computed(() => {
  const nomes = hexad.perfisEmpatados.map((perfil) => perfil.nome)
  return nomes.length > 1 ? `${nomes.slice(0, -1).join(', ')} e ${nomes.at(-1)}` : nomes[0]
})

function escolher(opcao) {
  if (hexad.aDesempatar) hexad.responderDesempate(opcao.perfil)
  else hexad.responder(pergunta.value.id, opcao.perfil)
  if (hexad.concluido) router.push({ name: 'hexad-resultado' })
}
</script>

<template>
  <main class="pagina">
    <template v-if="hexad.aDesempatar">
      <p class="progresso">Pergunta de desempate</p>
      <progress :value="1" :max="1" aria-label="Progresso do questionário" />
    </template>
    <template v-else>
      <p class="progresso">Pergunta {{ hexad.indice + 1 }} de {{ hexad.totalPerguntas }}</p>
      <progress :value="hexad.indice + 1" :max="hexad.totalPerguntas" aria-label="Progresso do questionário" />
    </template>

    <section class="cartao">
      <p v-if="hexad.aDesempatar" class="aviso">
        Ficaste empatado entre <strong>{{ nomesEmpatados }}</strong>. Responde a mais esta pergunta para
        desempatar.
      </p>
      <h1>{{ pergunta.texto }}</h1>
      <div class="opcoes">
        <button
          v-for="opcao in pergunta.opcoes"
          :key="`${pergunta.id}-${opcao.perfil}`"
          type="button"
          :class="{ escolhida: respostaAtual === opcao.perfil }"
          :aria-pressed="respostaAtual === opcao.perfil"
          @click="escolher(opcao)"
        >
          {{ opcao.texto }}
        </button>
      </div>
    </section>

    <nav class="navegacao">
      <button v-if="hexad.indice > 0 || hexad.aDesempatar" type="button" @click="hexad.anterior()">← Pergunta anterior</button>
      <RouterLink :to="{ name: 'menu' }">Voltar ao menu</RouterLink>
    </nav>
  </main>
</template>

<style scoped>
.pagina { max-width: 640px; margin: 0 auto; padding: 32px 20px; color: #243b4a; font-family: system-ui, sans-serif; }
.progresso { margin: 0 0 6px; font-weight: 600; }
progress { width: 100%; accent-color: #243b4a; }
.cartao { margin: 20px 0; padding: 22px; background: #fffdf8; border: 3px solid #243b4a; border-radius: 12px; box-shadow: 6px 6px 0 #243b4a; }
.aviso { margin: 0 0 14px; padding: 10px 14px; border-radius: 8px; background: #f6e3c8; line-height: 1.5; }
.cartao h1 { margin: 0 0 20px; font-size: 1.25rem; line-height: 1.5; }
.opcoes { display: grid; gap: 10px; }
.opcoes button { padding: 13px 15px; border: 2px solid #243b4a; border-radius: 8px; background: #dcebe7; color: #243b4a; font: inherit; text-align: left; cursor: pointer; }
.opcoes button:hover, .opcoes button:focus-visible, .opcoes .escolhida { background: #e8b77b; }
.navegacao { display: flex; gap: 16px; align-items: center; }
.navegacao button { padding: 0; border: 0; background: none; color: inherit; font: inherit; text-decoration: underline; cursor: pointer; }
.navegacao a { margin-left: auto; color: inherit; }
</style>
