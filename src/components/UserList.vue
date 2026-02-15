<script setup lang="ts">
import { onMounted } from 'vue';
import { useUserStore } from '../stores/userStore'; // استيراد الستور
import { storeToRefs } from 'pinia'; // عشان نحافظ على الـ Reactivity
import DataList from './DataList.vue';

const store = useUserStore();

// 1. استخراج الـ State (لازم storeToRefs للحفاظ على الـ Reactivity)
const { usersList, loading} = storeToRefs(store);

// 2. استخراج الـ Actions (مش محتاج storeToRefs)
const { fetchUsers } = store;

onMounted(() => {
  fetchUsers(); // هتشتغل بس لو الستور فاضي
});
</script>

<template>
  <div class="user-list">
    <h1>Users Directory</h1>
    
    <DataList :items="usersList || []" :loading="loading">
      
      <template #default="{ item }">
        <router-link :to="{ name: 'user-details', params: { id: item?.id } }" class="user-link">
          <strong>{{ item?.name }}</strong>
        </router-link>
        <div class="email">📧 {{ item?.email }}</div>
      </template>
    </DataList>
  </div>
</template>

<style scoped>
.user-list { max-width: 500px; margin: 20px auto; font-family: sans-serif; }
.search-box { margin-bottom: 20px; }
input { width: 100%; padding: 10px; font-size: 16px; margin-bottom: 5px; }
ul { list-style: none; padding: 0; }
li { background: #f4f4f4; margin-bottom: 10px; padding: 10px; border-radius: 4px; }
.error { color: red; }
</style>