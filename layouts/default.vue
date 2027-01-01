<template>
  <div>
    <!-- Here nuxt will replace page content -->
    <slot></slot>
  </div>
</template>

<script setup>
useHead({
  title: 'Luma Newsletter - Canton Liquidity Evening: Lisbon — Friday, Jan 8, 2027',
  link: [
    { rel: 'icon', type: 'image/png', href: '/images/logo.png' }
  ],
  meta: [
    {
      name: 'description',
      content: 'Get kick-off alerts, live evening updates, and your 6-digit raffle number for Canton Liquidity Evening: Lisbon at Lunar Strategy.'
    }
  ]
}); 
</script>
