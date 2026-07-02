<template>
  <div class="space-y-3">
    <div
      v-for="item in faqs"
      :key="item.id"
      class="rounded-xl border border-white/5 overflow-hidden transition-all duration-200"
      :style="{
        background: openId === item.id ? 'rgba(14,27,46,0.8)' : 'rgba(14,27,46,0.4)',
        borderColor: openId === item.id ? 'rgba(77,225,255,0.15)' : 'rgba(255,255,255,0.05)'
      }"
    >
      <button
        class="w-full flex items-center justify-between px-5 py-4 text-left transition-colors duration-150"
        @click="toggle(item.id)"
      >
        <span class="font-display font-medium text-sm text-ice pr-4">{{ item.question }}</span>
        <div class="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300"
             :style="{
               background: openId === item.id ? 'rgba(77,225,255,0.15)' : 'rgba(255,255,255,0.05)',
               transform: openId === item.id ? 'rotate(45deg)' : 'none'
             }">
          <svg class="w-3.5 h-3.5" :style="{ color: openId === item.id ? '#4DE1FF' : '#7C8A96' }"
               fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16M4 12h16"/>
          </svg>
        </div>
      </button>

      <Transition name="accordion">
        <div v-if="openId === item.id" class="px-5 pb-5">
          <div class="divider mb-4"></div>
          <p class="text-slate text-sm leading-relaxed">{{ item.answer }}</p>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { FAQ } from '../../data/faq'

defineProps<{ faqs: FAQ[] }>()

const openId = ref<string | null>(null)

function toggle(id: string) {
  openId.value = openId.value === id ? null : id
}
</script>

<style scoped>
.accordion-enter-active,
.accordion-leave-active {
  transition: opacity 0.2s ease, max-height 0.3s ease;
  overflow: hidden;
  max-height: 300px;
}
.accordion-enter-from,
.accordion-leave-to {
  opacity: 0;
  max-height: 0;
}
</style>
