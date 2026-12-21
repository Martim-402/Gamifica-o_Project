<template>
    <div class = "cenario" :class="{ escuro: escurecer }" :style="{backgroundImage:`url(${imagem})`}">
        <slot/>
    </div>
</template>

<script>
export default {
    name: "Background",
    props:
        {cenario: {type : String, required : true},
        escurecer: {type : Boolean, default : false}
},
    computed: {
        imagem(){
            return `${import.meta.env.BASE_URL}assets/cenarios/${this.cenario}.png`
        }
    }
}

</script>

<style scoped>
.cenario {
  position: relative;
  min-height: 100vh;
  background-size: cover;
  background-position: center;
  image-rendering: pixelated;
}

/* Camada escura por cima da imagem, mas por baixo do conteúdo */
.escuro::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(27, 8, 53, 0.6);
  animation: escurecer 0.4s ease;
}

/* O conteúdo do slot fica por cima da camada escura */
.cenario > * {
  position: relative;
}

@keyframes escurecer {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .escuro::before {
    animation: none;
  }
}
</style>