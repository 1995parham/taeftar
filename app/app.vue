<script setup lang="ts">
const { city, source, start, search, useMyLocation } = useLocation();
const { parts, target, upcoming, dua, toggleHours } = useCountdown();

useHead({
  title: computed(() => `تا ${target.value} - ${city.value.name}`),
});

onMounted(start);
</script>

<template>
  <div class="app">
    <AppHeader
      :city="city.name"
      :source="source"
      :fajr="upcoming.fajr"
      :maghrib="upcoming.maghrib"
      @search="search"
      @locate="useMyLocation"
    />

    <main class="main">
      <CountdownCircle :parts="parts" :target="target" @toggle="toggleHours" />
      <DuaCard v-if="dua" :dua="dua" />
    </main>

    <footer class="footer">
      <a href="https://github.com/fandogh" target="_blank" rel="noopener" aria-label="Fandogh">
        <img src="~/assets/img/fandogh.webp" width="50" height="50" alt="" />
      </a>
      <a href="https://github.com/1995parham/taeftar" target="_blank" rel="noopener" aria-label="GitHub">
        <img src="~/assets/img/1995parham-logo.svg" width="75" height="50" alt="" />
      </a>
    </footer>
  </div>
</template>
