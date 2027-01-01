<template>
  <div>
    <!-- Here nuxt will replace page content -->
    <slot></slot>
  </div>
</template>

<script setup>
useHead({
  title: "Send, save, and spend.",
  link: [{ rel: 'icon', type: 'image/png', href: '/images/logo_small.svg' }],
  // meta: [{ name: 'description', content: 'My amazing site' }]
});
</script>
