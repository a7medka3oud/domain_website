<template>
  <header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
    <div class="glass-panel border-b border-white/5" :class="{ 'bg-navy/95': isScrolled }">
      <div class="section-padding max-w-screen-xl mx-auto flex items-center justify-between h-16">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-2.5 group">
          <div class="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-105"
               style="background: linear-gradient(135deg, rgba(77,225,255,0.15), rgba(77,225,255,0.3)); border: 1px solid rgba(77,225,255,0.3);">
            <span style="color: #4DE1FF; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 14px;">N</span>
          </div>
          <span style="font-family: 'Space Grotesk', sans-serif; font-weight: 600; color: #EAF0F6; font-size: 18px; letter-spacing: -0.02em;">
            Name<span style="color: #4DE1FF;">Vault</span>
          </span>
        </RouterLink>

        <!-- Nav desktop -->
        <nav class="hidden md:flex items-center gap-7">
          <RouterLink to="/browse" class="nav-link" :class="{ active: isActive('/browse') }">Browse</RouterLink>
          <RouterLink to="/collections" class="nav-link" :class="{ active: isActive('/collections') }">Collections</RouterLink>
          <RouterLink to="/how-it-works" class="nav-link" :class="{ active: isActive('/how-it-works') }">How It Works</RouterLink>
          <RouterLink to="/sell" class="nav-link" :class="{ active: isActive('/sell') }">Sell</RouterLink>
        </nav>

        <!-- CTA + Mobile toggle -->
        <div class="flex items-center gap-3">
          <RouterLink to="/browse" class="btn-primary text-xs px-4 py-2 hidden sm:inline-flex">
            Browse Domains
          </RouterLink>
          <button
            class="md:hidden flex flex-col gap-1.5 p-2"
            @click="mobileOpen = !mobileOpen"
            aria-label="Toggle menu"
          >
            <span class="block w-5 h-0.5 transition-all duration-200"
                  :style="{ background: 'rgba(234,240,246,0.7)', transform: mobileOpen ? 'rotate(45deg) translate(4px, 6px)' : 'none' }"></span>
            <span class="block w-5 h-0.5 transition-all duration-200"
                  :style="{ background: 'rgba(234,240,246,0.7)', opacity: mobileOpen ? '0' : '1' }"></span>
            <span class="block w-5 h-0.5 transition-all duration-200"
                  :style="{ background: 'rgba(234,240,246,0.7)', transform: mobileOpen ? 'rotate(-45deg) translate(4px, -6px)' : 'none' }"></span>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile menu -->
    <Transition name="slide-down">
      <div v-if="mobileOpen" class="glass-panel border-b border-white/5 md:hidden">
        <nav class="section-padding py-5 flex flex-col gap-5">
          <RouterLink to="/browse" class="nav-link text-base" @click="mobileOpen = false">Browse Domains</RouterLink>
          <RouterLink to="/collections" class="nav-link text-base" @click="mobileOpen = false">Collections</RouterLink>
          <RouterLink to="/how-it-works" class="nav-link text-base" @click="mobileOpen = false">How It Works</RouterLink>
          <RouterLink to="/sell" class="nav-link text-base" @click="mobileOpen = false">Sell a Domain</RouterLink>
          <RouterLink to="/faq" class="nav-link text-base" @click="mobileOpen = false">FAQ</RouterLink>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useWindowScroll } from '@vueuse/core'

const route = useRoute()
const mobileOpen = ref(false)
const { y } = useWindowScroll()
const isScrolled = computed(() => y.value > 40)

function isActive(path: string) {
  return route.path.startsWith(path)
}
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
