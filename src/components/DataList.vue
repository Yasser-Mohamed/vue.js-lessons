<script setup lang="ts" generic="T">
defineProps<{
  items: (T & { id: number })[];
  loading: boolean;
}>();
</script>

<template>
  <div class="list-container">
    <div v-if="loading" class="loading">
      ⏳ Loading data...
    </div>

    <div v-else-if="items && items.length === 0" class="empty">
      No items found.
    </div>

    <ul v-else>
      <li v-for="item in items" :key="item.id">
        <slot :item="item"></slot>
      </li>
    </ul>
  </div>
</template>

<style scoped>
ul { list-style: none; padding: 0; }
li { 
  border-bottom: 1px solid #eee; 
  padding: 10px;
}
</style>