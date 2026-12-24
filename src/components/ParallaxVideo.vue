<template>
  <template v-for="(video, index) in props.videos" :key="video.id">
    <div :id="`video-${video.id}`"
      :class="`parallax-video-container ${video.isFullscreen ? 'parallax-video-container-fullscreen' : ''}`"
      :style="index === 0 ? undefined : { transform: 'translate3d(0, -100%, 0)' }">
      <picture>
        <source media="(max-width: 767px)" :srcset="`/assets/${video.name}-movil.webp`">
        <img :src="`/assets/${video.name}.webp`" alt="" class="parallax-video"
          :loading="index === 0 ? 'eager' : 'lazy'">
      </picture>
      <video :id="`player-${video.id}`" loop muted playsinline preload="none" aria-hidden="true"
        class="parallax-video"></video>
    </div>
  </template>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'

interface Video {
  /** Nombre base en /assets: {name}.mp4, {name}-movil.mp4 y sus pósteres .webp */
  name: string;
  id: string;
  isFullscreen: boolean;
}

const props = defineProps<{
  videos: Video[]
}>();

let observer: IntersectionObserver | undefined;

// Cada vídeo se descarga y se reproduce solo cuando su sección está a la vista.
const observeSections = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const suffix = window.matchMedia('(max-width: 767px)').matches ? '-movil' : '';

  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const id = entry.target.id.replace('section-', '');
      const video = props.videos.find((v) => v.id === id);
      const player = document.getElementById(`player-${id}`) as HTMLVideoElement | null;
      if (!video || !player) return;

      if (entry.isIntersecting) {
        if (!player.src) player.src = `/assets/${video.name}${suffix}.mp4`;
        player.muted = true;
        player.play().catch(() => {});
      } else {
        player.pause();
      }
    });
  });

  props.videos.forEach((video) => {
    const section = document.getElementById(`section-${video.id}`);
    if (section) observer!.observe(section);
  });
};

const handleScroll = () => {

  requestAnimationFrame(() => {
    props.videos.forEach((video) => {
      const sectionElement = document.getElementById(`section-${video.id}`);
      const videoElement = document.getElementById(`video-${video.id}`);
      const playerElement = document.getElementById(`player-${video.id}`);

      if (sectionElement && videoElement && playerElement) {
        const rect = sectionElement.getBoundingClientRect();
        const distanceFromTop = window.scrollY - sectionElement.offsetTop;

        if (rect.bottom < 0 || rect.top > window.innerHeight) {
          videoElement.style.transform = `translate3d(0, -100%, 0)`;
        } else {
          let translateY = Math.round(-distanceFromTop);
          translateY += video.id === '1' ? 0 : -100;
          videoElement.style.transform = `translate3d(0, ${translateY}px, 0)`;
        }
        const playerTranslateY = Math.round(distanceFromTop * 0.8);
        playerElement.style.transform = `translateY(${playerTranslateY * 0.8}px)`;
      }
    });
  });
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
  observeSections();
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  observer?.disconnect();
});
</script>

<style scoped>
.parallax-video-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  backface-visibility: hidden;
}

.parallax-video-container-fullscreen {
  height: 110vh;
}

.parallax-video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  display: block;
  object-fit: cover;
}
</style>