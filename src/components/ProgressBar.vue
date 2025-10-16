
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ i: number; n: number }>()
const pct = computed(() => Math.round((100 * Math.max(0, Math.min(props.n, props.i))) / Math.max(1, props.n)))
</script>
<template>
  <div class="d-flex align-center" aria-live="polite">
    <v-progress-linear :model-value="pct" height="10" class="flex-grow-1 mr-2" />
    <div class="text-caption">Q {{ i }}/{{ n }} ・ {{ pct }}%</div>
  </div>
</template>
