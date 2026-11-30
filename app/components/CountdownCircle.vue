<script setup lang="ts">
defineProps<{
  parts: { value: number; label: string }[];
  target: string;
}>();

defineEmits<{ toggle: [] }>();
</script>

<template>
  <div class="counter-wrap">
    <button type="button" class="counter" title="نمایش با ساعت یا با دقیقه" @click="$emit('toggle')">
      <span class="sr-only" aria-live="polite">{{ parts[0]?.value }} {{ parts[0]?.label }} مونده تا {{ target }}</span>
      <span class="counter-value" aria-hidden="true">{{ parts[0]?.value }}</span>
      <span class="counter-unit" aria-hidden="true">{{ parts[0]?.label }}</span>
      <span v-if="parts[1]" class="counter-unit" aria-hidden="true">+ {{ parts[1].value }} {{ parts[1].label }}</span>
      <span class="counter-target" aria-hidden="true">مونده تا {{ target }}</span>
    </button>
    <img class="counter-img" src="~/assets/img/eftar.webp" alt="" />
  </div>
</template>
