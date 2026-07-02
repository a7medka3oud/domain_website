<template>
  <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
    <RouterLink
      v-for="collection in collections"
      :key="collection.id"
      :to="`/collections#${collection.id}`"
      class="group relative overflow-hidden rounded-xl2 p-4 border border-white/5 transition-all duration-300 hover:border-white/10 hover:-translate-y-0.5"
      style="background: rgba(14,27,46,0.6);"
    >
      <!-- Background gradient -->
      <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
           :style="{ background: `radial-gradient(ellipse 80% 60% at 0% 0%, ${collection.accentColor}10 0%, transparent 70%)` }">
      </div>

      <div class="relative z-10">
        <!-- Icon -->
        <div class="w-9 h-9 rounded-xl flex items-center justify-center mb-3 text-base transition-transform duration-300 group-hover:scale-110"
             :style="{ background: `${collection.accentColor}15`, border: `1px solid ${collection.accentColor}20`, color: collection.accentColor }">
          {{ collection.icon }}
        </div>

        <!-- Name -->
        <p class="font-display font-semibold text-sm text-ice mb-0.5">{{ collection.name }}</p>
        <p v-if="collection.nameAr" class="text-xs mb-1" style="color: rgba(214,178,94,0.7); font-size: 11px;">
          {{ collection.nameAr }}
        </p>

        <!-- Count -->
        <p class="text-xs text-slate">
          {{ collection.count }} domain{{ collection.count !== 1 ? 's' : '' }}
        </p>
      </div>
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import collectionsData from '../../data/collections'

const collections = collectionsData
</script>
