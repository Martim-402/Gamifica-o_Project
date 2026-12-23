<template>
  <Background cenario="Sala_aula">
  <main class="pagina">
    <Quadro class="cartao">
      <template v-if="hexad.perfilDominante">
        <p>O teu perfil dominante é</p>
        <h1>{{ hexad.perfilDominante.nome }}</h1>
        <p>{{ hexad.perfilDominante.descricao }}</p>
      </template>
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

      <nav class="navegacao">
        <button class="botao" type="button" @click="repetir">Repetir o questionário</button>
        <RouterLink :to="{ name: 'menu' }">Voltar ao menu</RouterLink>
      </nav>
    </Quadro>
  </main>
  </Background>
</template>

<script>
import { useHexadStore } from '@/stores/hexad'
import Background from '@/components/Background.vue'
import Quadro from '@/components/Quadro.vue'

export default {
  name: 'HexadResultadoView',
  components: { Background, Quadro },
  data() {
    return {
      hexad: useHexadStore(),
      mostrarDados: false,
    }
  },
  methods: {
    async repetir() {
      // Mudamos de página primeiro, para o resultado não ficar vazio no ecrã.
      await this.$router.push({ name: 'hexad' })
      this.hexad.reiniciar()
    },
  },
}
</script>

<style scoped>
.pagina {
  max-width: 560px;
  min-height: 100vh;
  box-sizing: border-box;
  font-size: .95rem;
  margin: 0 auto;
  padding: 32px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.cartao {
  color: #F5E6D3;
  font-family: 'Pixelify Sans', system-ui, sans-serif;
  line-height: 1.6;
}

.cartao p {
  margin: 0 0 8px;
}

.cartao h1 {
  margin: 0 0 8px;
  font-size: 1.5rem;
}

.nota {
  font-style: italic;
  opacity: .8;
}

.ver-dados {
  display: block;
  margin: 12px 0 0 auto;
}

.dados {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows .3s ease, visibility .3s;
}

.dados.aberto {
  grid-template-rows: 1fr;
  visibility: visible;
}

.dados-conteudo {
  min-height: 0;
  overflow: hidden;
}

@media (prefers-reduced-motion: reduce) {
  .dados {
    transition: none;
  }
}

h2 {
  margin: 16px 0 12px;
  padding-top: 16px;
  border-top: 2px solid #F5E6D3;
  font-size: 1rem;
}

ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 10px;
}

li {
  display: grid;
  grid-template-columns: 100px 1fr 36px;
  gap: 12px;
  align-items: center;
}

progress {
  width: 100%;
  accent-color: #F09467;
}

.navegacao {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.botao {
  padding: 8px 14px;
  border: 2px solid #F5E6D3;
  border-radius: 0;
  background: transparent;
  color: #F5E6D3;
  font: inherit;
  cursor: pointer;
}

.botao:hover,
.botao:focus-visible {
  background: #F09467;
  border-color: #F09467;
  color: #1B0835;
}

.navegacao a {
  color: inherit;
}
</style>
