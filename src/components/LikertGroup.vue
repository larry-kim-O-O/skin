
<script setup lang="ts">
import { computed } from 'vue'
interface Props { modelValue: number | null; min: number; max: number; labels?: string[]; name: string }
const props = defineProps<Props>()
const emit = defineEmits<{ 'update:modelValue':[number] }>()

const model = computed({
  get: () => props.modelValue as number | null,
  set: (val: number | null) => { if (typeof val === 'number') emit('update:modelValue', val) }
})
const options = computed(() => {
  const len = props.max - props.min + 1
  return Array.from({length: len}, (_,i) => ({
    value: props.min + i,
    label: (props.labels && props.labels.length === len) ? props.labels[i] : String(props.min + i)
  }))
})
</script>
<template>
  <v-radio-group v-model="model" :name="name" class="likert-vertical">
    <v-radio v-for="opt in options" :key="opt.value" :label="opt.label" :value="opt.value" />
  </v-radio-group>
</template>
<style scoped>
.likert-vertical :deep(.v-selection-control) { margin-block: 6px; }
</style>
