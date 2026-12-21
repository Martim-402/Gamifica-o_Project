<template>
  <section class="dialogo" aria-label="Diálogo narrativo">
    <div class="cabecalho">
      <span class="retrato" aria-hidden="true">{{ personagem ? personagem.nome.charAt(0) : '✦' }}</span>
      <strong>{{ personagem ? personagem.nome : 'Narrador' }}</strong>
    </div>
    <p class="fala">{{ texto }}</p>

    <div v-if="opcoes.length" class="opcoes">
      <button
        v-for="opcao in opcoes"
        :key="opcao.id"
        type="button"
        @click="escolher(opcao)"
      >
        {{ opcao.texto }}
      </button>
    </div>
    <p v-else class="fim">Continuação do capítulo em desenvolvimento.</p>
  </section>
</template>

<script>
export default {
  name: 'CaixaDialogo',
  props: {
    personagem: { type: Object, default: null },
    texto: { type: String, required: true },
    opcoes: { type: Array, default: () => [] },
  },
  emits: ['escolher'],
  methods: {
    // Avisa o componente pai de qual foi a opção escolhida.
    escolher(opcao) {
      this.$emit('escolher', opcao)
    },
  },
}
</script>

<style scoped>
.dialogo {
  background: #fffdf8;
  border: 3px solid #243b4a;
  border-radius: 12px;
  box-shadow: 6px 6px 0 #243b4a;
  padding: 22px;
}

.cabecalho {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #243b4a;
  font-size: 1.15rem;
}

.retrato {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border: 2px solid #243b4a;
  border-radius: 8px;
  background: #dcebe7;
  font-size: 1.5rem;
  font-weight: 800;
}

.fala {
  line-height: 1.7;
  font-size: 1.08rem;
  margin: 18px 0 22px;
}

.opcoes {
  display: grid;
  gap: 10px;
}

.opcoes button {
  width: 100%;
  padding: 13px 15px;
  border: 2px solid #243b4a;
  border-radius: 8px;
  background: #dcebe7;
  color: #243b4a;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background .15s, transform .15s;
}

.opcoes button:hover,
.opcoes button:focus-visible {
  background: #e8b77b;
  transform: translateX(3px);
}

.fim {
  margin-bottom: 0;
  color: #526977;
  font-style: italic;
}
</style>
