<!-- <template>
  <First />
</template>
<script setup lang="ts">
import First from './components/First.vue'
</script>

<style scoped>

</style> -->

<template>
  <div id="app">
    <button @click="count++">count{{count}}</button>
  </div>
</template>
<script lang="ts">
import { ref } from 'vue'

export default {
  setup() {
    return { count: ref(0)}
  }
}

</script>

<style scoped>

</style>