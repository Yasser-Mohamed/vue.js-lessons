<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

// استيراد القوالب
import DefaultLayout from './layouts/DefaultLayout.vue'
import BlankLayout from './layouts/BlankLayout.vue'

const route = useRoute()

// خريطة القوالب (Map)
const layouts = {
  DefaultLayout,
  BlankLayout
}

// حساب القالب الحالي
const currentLayout = computed(() => {
  // 1. شوف الراوت عايز layout اسمه إيه (من الـ meta)
  const layoutName = route.meta.layout as string;
  
  // 2. لو موجود في الخريطة هاته، لو مش موجود هات الـ Default
  // @ts-ignore (عشان Typescript ميعترضش لو الاسم مش موجود)
  return layouts[layoutName] || DefaultLayout
})
</script>

<template>
  <div>
    <component :is="currentLayout">
    <RouterView />
  </component>
  </div>
</template>

<style scoped>
.container {
  max-width: 500px;
  margin: 0 auto;
  font-family: sans-serif;
}
.input-group {
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
}
input {
  padding: 8px;
  flex: 1;
}
ul {
  list-style: none;
  padding: 0;
}
</style>