<template>
    <div class = "cenario" :style="{backgroundImage:`url(${imagem})`}">
        {{ cenario }}
    </div>
</template>

<script>
export default {
    props:
        {cenario: {type : String, required : true}
},
    computed: {
        imagem(){
            return `${import.meta.env.BASE_URL}assets/cenarios/${this.cenario}.png`
        }
    }
}

</script>

<style lang="scss" scoped>

</style>