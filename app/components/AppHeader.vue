<script setup lang="ts">
import { type LocationSource, sourceLabels } from "~/composables/useLocation";

defineProps<{
  city: string;
  source: LocationSource;
  fajr: string;
  maghrib: string;
}>();

const emit = defineEmits<{
  search: [query: string];
  locate: [];
}>();

const searching = ref(false);
const query = ref("");
const input = ref<HTMLInputElement | null>(null);

async function open(): Promise<void> {
  searching.value = true;
  query.value = "";
  await nextTick();
  input.value?.focus();
}

function submit(): void {
  const q = query.value.trim();
  if (q) {
    emit("search", q);
  }
  searching.value = false;
}
</script>

<template>
  <header class="header">
    <div class="panel place">
      <span class="muted">به وقت</span>
      <form v-if="searching" role="search" @submit.prevent="submit">
        <input
          ref="input"
          v-model="query"
          class="search"
          placeholder="نام شهر..."
          aria-label="نام شهر"
          @keydown.esc="searching = false"
          @blur="searching = false"
        />
      </form>
      <button v-else type="button" class="city" title="جستجوی شهر" @click="open">{{ city }}</button>
      <span class="badge">{{ sourceLabels[source] }}</span>
      <button
        v-if="source === 'search'"
        type="button"
        class="locate"
        title="موقعیت من"
        aria-label="موقعیت من"
        @click="emit('locate')"
      >
        ⌖
      </button>
    </div>

    <dl class="panel times">
      <div>
        <dt>اذان صبح</dt>
        <dd>{{ fajr }}</dd>
      </div>
      <div>
        <dt>اذان مغرب</dt>
        <dd>{{ maghrib }}</dd>
      </div>
    </dl>
  </header>
</template>
