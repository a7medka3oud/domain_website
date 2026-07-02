<template>
  <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
    <div v-for="badge in badges" :key="badge.title"
         class="flex items-start gap-3 p-4 rounded-xl border border-white/5"
         style="background: rgba(14,27,46,0.4);">
      <div class="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
           style="background: rgba(77,225,255,0.08); border: 1px solid rgba(77,225,255,0.15);">
        <span style="color: #4DE1FF; font-size: 16px;">{{ badge.icon }}</span>
      </div>
      <div>
        <p class="font-display font-semibold text-sm text-ice mb-0.5">{{ badge.title }}</p>
        <p class="text-xs text-slate leading-relaxed">{{ badge.desc }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const badges = [
  { icon: '🔒', title: 'Secure Escrow', desc: 'Your payment is held until transfer completes.' },
  { icon: '✓', title: 'Verified Ownership', desc: 'All domains are confirmed before listing.' },
  { icon: '⚡', title: 'Fast Handover', desc: 'Most transfers complete in 1–7 days.' },
  { icon: '◎', title: 'Expert Support', desc: 'We assist with every step of the transfer.' },
]
</script>
