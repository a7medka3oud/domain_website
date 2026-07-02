<template>
  <RouterLink
    :to="`/domain/${domain.id}`"
    class="domain-card group block p-5 cursor-pointer"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
  >
    <!-- Top row -->
    <div class="flex items-start justify-between mb-4">
      <div class="flex flex-wrap gap-1.5">
        <span v-if="domain.isPremium" class="badge-premium">
          <span>◈</span> Premium
        </span>
        <span v-if="domain.isOneWord" class="badge-gold">
          One-Word
        </span>
        <span v-for="cat in domain.category.slice(0, 2)" :key="cat" class="badge-category">
          {{ cat }}
        </span>
      </div>
      <div class="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <span class="text-slate text-xs">View</span>
        <svg class="w-3.5 h-3.5 text-slate" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 17L17 7M17 7H7M17 7v10"/>
        </svg>
      </div>
    </div>

    <!-- Domain name -->
    <div class="mb-4">
      <div class="flex items-baseline gap-0.5 mb-1">
        <span class="font-display font-semibold text-2xl tracking-tight transition-colors duration-200"
              :style="{ color: hovered ? '#4DE1FF' : '#EAF0F6' }">
          {{ domain.name }}
        </span>
        <span class="text-slate text-lg font-light">{{ domain.tld }}</span>
      </div>

      <!-- Availability pulse -->
      <div class="flex items-center gap-2">
        <span class="availability-dot"></span>
        <span class="text-xs text-slate">Available now</span>
      </div>
    </div>

    <!-- Why it works (on hover) -->
    <div class="overflow-hidden transition-all duration-300"
         :style="{ maxHeight: hovered ? '100px' : '0', opacity: hovered ? 1 : 0 }">
      <p class="text-slate text-xs leading-relaxed mb-3 pr-2">
        {{ domain.whyItWorks.slice(0, 100) }}...
      </p>
    </div>

    <!-- Best for (always visible) -->
    <div class="mb-4">
      <p class="text-xs text-slate mb-2">Best for</p>
      <div class="flex flex-wrap gap-1.5">
        <span v-for="use in domain.bestFor.slice(0, 2)" :key="use"
              class="text-xs px-2 py-1 rounded-lg"
              style="background: rgba(255,255,255,0.04); color: rgba(234,240,246,0.6); border: 1px solid rgba(255,255,255,0.05);">
          {{ use }}
        </span>
      </div>
    </div>

    <!-- Name score -->
    <div class="mb-4">
      <div class="flex items-center justify-between mb-1.5">
        <span class="text-xs text-slate">NameScore™</span>
        <span class="text-xs font-semibold" style="color: #4DE1FF;">{{ domain.nameScore }}/100</span>
      </div>
      <div class="name-score-track">
        <div class="name-score-fill" :style="{ width: `${domain.nameScore}%`, opacity: hovered ? 1 : 0.6 }"></div>
      </div>
    </div>

    <!-- Price row -->
    <div class="flex items-center justify-between pt-3 border-t border-white/5">
      <div>
        <p class="text-xs text-slate mb-0.5">Listed price</p>
        <p class="font-display font-semibold text-xl tracking-tight"
           :class="{ 'shimmer-text': domain.isPremium }"
           :style="!domain.isPremium ? { color: '#EAF0F6' } : {}">
          ${{ domain.price.toLocaleString() }}
        </p>
      </div>
      <div class="btn-secondary text-xs px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        Make Offer
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import type { Domain } from '../../data/domains'

defineProps<{ domain: Domain }>()

const hovered = ref(false)
</script>
