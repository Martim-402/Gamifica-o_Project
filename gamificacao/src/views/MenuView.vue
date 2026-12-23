<template>
  <Background cenario="Sala_aula">
    <main class="menu">
      <Quadro class="cartao">
        <h1>O nosso jogo</h1>
        <nav class="opcoes">
          <RouterLink class="botao" :to="{ name: 'hexad' }">Descobrir o meu perfil de jogador</RouterLink>
          <RouterLink v-if="hexad.concluido" class="botao" :to="{ name: 'hexad-resultado' }">
            Ver o meu resultado
          </RouterLink>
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
  name: 'MenuView',
  components: { Background, Quadro },
  data() {
    return {
      hexad: useHexadStore(),
    }
  },
}
</script>

<style scoped>
.menu {
  max-width: 520px;
  min-height: 100vh;
  box-sizing: border-box;
  margin: 0 auto;
  padding: 48px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.cartao {
  color: #F5E6D3;
  font-family: 'Pixelify Sans', system-ui, sans-serif;
  text-align: center;
}

.cartao h1 {
  margin: 0 0 20px;
  font-size: 1.5rem;
  font-weight: 600;
}

.opcoes {
  display: grid;
  gap: 10px;
}

.botao {
  padding: 12px 14px;
  border: 2px solid #F5E6D3;
  background: transparent;
  color: #F5E6D3;
  text-decoration: none;
}

.botao:hover,
.botao:focus-visible {
  background: #F09467;
  border-color: #F09467;
  color: #1B0835;
}
</style>
