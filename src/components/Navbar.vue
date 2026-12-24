<template>
  <nav class="fixed w-full h-28 bg-transparent flex justify-center items-center z-20 pointer-events-none">
    <a :href="pages.home[locale]" :aria-label="t.homeLabel" class="pointer-events-auto">
      <img class="h-20 w-20 aspect-square" src="/favicon.png" width="80" height="80" alt="Ondo Tattoo">
    </a>
    <a :href="pages[page][other]" :hreflang="other" :lang="other" :aria-label="other === 'en' ? 'English' : 'Español'"
      class="pointer-events-auto absolute right-4 md:right-10 px-3 py-2 text-xl text-white bg-zinc-900/60 border border-white/40 hover:bg-white hover:text-zinc-900">
      {{ other.toUpperCase() }}
    </a>
  </nav>
</template>

<script setup lang="ts">
import { ui, pages, type Locale, type PageKey } from "../i18n";

const props = withDefaults(defineProps<{ locale?: Locale; page?: PageKey }>(), { locale: "es", page: "home" });
const t = ui[props.locale];
const other: Locale = props.locale === "es" ? "en" : "es";
</script>
