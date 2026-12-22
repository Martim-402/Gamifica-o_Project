<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useHexadStore } from '../stores/hexad'

const router = useRouter()
const hexad = useHexadStore()
const mostrarDados = ref(false)

async function repetir() {
  // Mudamos de página primeiro, para o resultado não ficar vazio no ecrã.
  await router.push({ name: 'hexad' })
  hexad.reiniciar()
}
</script>

<template>
  <main class="pagina">
    <section class="cartao">
      <p>O teu perfil dominante é</p>
      <h1>{{ hexad.perfilDominante?.nome }}</h1>
      <p>{{ hexad.perfilDominante?.descricao }}</p>
      <p v-if="hexad.desempate" class="nota">
        Empataste com {{ hexad.perfisEmpatados.length }} perfis e a pergunta de desempate decidiu este.
      </p>
      <p v-if="hexad.perfilSecundario">
        Também tens traços de <strong>{{ hexad.perfilSecundario.nome }}</strong>.
      </p>

      <!-- O quadro expande com uma transição da altura (de 0fr para 1fr). -->
      <div id="dados-perfis" class="dados" :class="{ aberto: mostrarDados }">
        <div class="dados-conteudo">
          <h2>Todos os perfis</h2>
          <ul>
            <li v-for="perfil in hexad.ranking" :key="perfil.id">
              <span>{{ perfil.nome }}</span>
              <progress :value="perfil.pontos" :max="hexad.totalPerguntas" :aria-label="perfil.nome" />
              <span>{{ perfil.pontos }}/{{ hexad.totalPerguntas }}</span>
            </li>
          </ul>
        </div>
      </div>

      <button
        class="botao ver-dados"
        type="button"
        :aria-expanded="mostrarDados"
        aria-controls="dados-perfis"
        @click="mostrarDados = !mostrarDados"
      >
        {{ mostrarDados ? 'Ver menos dados' : 'Ver mais dados' }}
      </button>
    </section>

    <nav class="navegacao">
      <button class="botao" type="button" @click="repetir">Repetir o questionário</button>
      <RouterLink :to="{ name: 'menu' }">Voltar ao menu</RouterLink>
    </nav>
  </main>
</template>

<style scoped>
.pagina { max-width: 520px; font-size: .9rem; margin: 0 auto; padding: 32px 20px; color: #243b4a; font-family: system-ui, sans-serif; }
.cartao { padding: 18px; background: #fffdf8; border: 3px solid #243b4a; border-radius: 24px; box-shadow: 6px 6px 0 #243b4a; line-height: 1.6; }
.cartao p { margin: 0 0 8px; }
.cartao h1 { margin: 0 0 8px; font-size: 1.5rem; }
.nota { font-style: italic; color: #526977; }
.ver-dados { display: block; margin: 12px 0 0 auto; }
.dados { display: grid; grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows .3s ease, visibility .3s; }
.dados.aberto { grid-template-rows: 1fr; visibility: visible; }
.dados-conteudo { min-height: 0; overflow: hidden; }
@media (prefers-reduced-motion: reduce) { .dados { transition: none; } }
h2 { margin: 16px 0 12px; padding-top: 16px; border-top: 2px solid #dcebe7; font-size: 1rem; }
ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 10px; }
li { display: grid; grid-template-columns: 100px 1fr 36px; gap: 12px; align-items: center; }
progress { width: 100%; accent-color: #243b4a; }
.navegacao { margin-top: 24px; display: flex; justify-content: space-between; align-items: center; }
.botao { padding: 8px 14px; border: 2px solid #243b4a; border-radius: 16px; background: #dcebe7; color: inherit; font: inherit; cursor: pointer; }
.botao:hover, .botao:focus-visible { background: #e8b77b; }
.navegacao a { color: inherit; }
</style>
