<template>
  <div>
    <AppHeader />
    <div class="pt-24 pb-24">
      <!-- Header -->
      <div class="section-padding max-w-screen-xl mx-auto py-14">
        <p class="section-label mb-3">Curated Sets</p>
        <h1 class="font-display font-bold text-h1 text-ice tracking-tight mb-4">
          Collections
        </h1>
        <p class="text-slate text-lg max-w-lg leading-relaxed">
          Domains grouped by industry, style, and intent. Browse the set that matches where you're building.
        </p>
      </div>

      <!-- Collections list -->
      <div class="section-padding max-w-screen-xl mx-auto space-y-20">
        <div
          v-for="collection in collections"
          :key="collection.id"
          :id="collection.id"
          class="scroll-mt-24"
        >
          <!-- Collection header -->
          <div class="flex items-start justify-between mb-8 flex-wrap gap-4">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-xl"
                   :style="{ background: `${collection.accentColor}15`, border: `1px solid ${collection.accentColor}25`, color: collection.accentColor }">
                {{ collection.icon }}
              </div>
              <div>
                <div class="flex items-center gap-3 mb-1">
                  <h2 class="font-display font-semibold text-2xl text-ice tracking-tight">
                    {{ collection.name }}
                  </h2>
                  <span v-if="collection.nameAr" class="text-sm" style="color: #D6B25E;">
                    {{ collection.nameAr }}
                  </span>
                </div>
                <p class="text-slate text-sm max-w-lg">{{ collection.description }}</p>
              </div>
            </div>
            <span class="badge-category text-xs px-3 py-1.5">
              {{ collection.count }} domain{{ collection.count !== 1 ? 's' : '' }}
            </span>
          </div>

          <!-- Domains grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <DomainCard
              v-for="domain in getCollectionDomains(collection)"
              :key="domain.id"
              :domain="domain"
            />
          </div>

          <div class="divider mt-12"></div>
        </div>
      </div>
    </div>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import AppHeader from '../components/common/AppHeader.vue'
import AppFooter from '../components/common/AppFooter.vue'
import DomainCard from '../components/marketplace/DomainCard.vue'
import collectionsData, { type Collection } from '../data/collections'
import type { Domain } from '../data/domains'
import { useDomainsStore } from '../stores/domainsStore'

const store = useDomainsStore()
const collections = collectionsData

function getCollectionDomains(collection: Collection): Domain[] {
  return collection.domainIds
    .map(id => store.getDomainById(id))
    .filter((d): d is Domain => d !== undefined)
}
</script>
