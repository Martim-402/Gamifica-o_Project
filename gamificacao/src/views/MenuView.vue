<template>
  <main class="menu">
    <h1>O nosso jogo</h1>
    <RouterLink class="botao" :to="{ name: 'hexad' }">Descobrir o meu perfil de jogador</RouterLink>
    <RouterLink v-if="hexad.concluido" class="botao" :to="{ name: 'hexad-resultado' }">
      Ver o meu resultado
    </RouterLink>
  </main>
</template>

<script>
import { useHexadStore } from '@/stores/hexad'

export default {
  name: 'MenuView',
  data() {
    return {
      hexad: useHexadStore(),
    }
  },
}
</script>

<style scoped>
.menu { max-width: 640px; margin: 0 auto; padding: 48px 20px; display: grid; gap: 14px; color: #243b4a; font-family: system-ui, sans-serif; text-align: center; }
.botao { padding: 13px 15px; border: 2px solid #243b4a; border-radius: 8px; background: #dcebe7; color: #243b4a; text-decoration: none; }
.botao:hover, .botao:focus-visible { background: #e8b77b; }
</style>
