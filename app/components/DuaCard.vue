<script setup lang="ts">
import type { Dua } from "~/utils/duas";

defineProps<{ dua: Dua }>();
</script>

<template>
  <section class="panel dua" aria-labelledby="dua-title">
    <h2 id="dua-title">دعای روز {{ dua.day }} ماه رمضان</h2>
    <p class="dua-arabic" lang="ar">{{ dua.arabic }}</p>
    <p class="dua-persian">{{ dua.persian }}</p>
  </section>
</template>
