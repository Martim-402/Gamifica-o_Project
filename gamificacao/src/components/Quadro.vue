<template>
    <div class="quadro">
        <slot/>
    </div>
</template>

<script>
export default {
    name: 'Quadro',
}
</script>

<style scoped>
.quadro {
  /* Moldura em 9 partes: cantos de 14px fixos, lados e centro esticam */
  border-style: solid;
  border-width: 42px;
  border-image: url('/assets/ui/quadro.png') 14 fill / 42px stretch;
  image-rendering: pixelated;
}
</style>
