<script setup lang="ts">
import { ref, onMounted, watch, computed } from "vue";
import { RouterLink } from "vue-router";

// State
// لاحظ اننا مش محتاجين loading للكتابة، لأن الفلترة لحظية
const users = ref([] as { name: string; email: string; id: number }[]);
const loading = ref(false);
const error = ref("");
const searchQuery = ref("");

// Fetch Function (بنجيب الداتا كلها مرة واحدة)
async function fetchUsers() {
  try {
    loading.value = true;
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error("Failed to fetch");
    users.value = await response.json();
  } catch (err: any) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

// Lifecycle
onMounted(() => {
  fetchUsers();
});

// Computed (ده "العقل" اللي بيفلتر لوحده)
// ميزته في Vue إنه Cached، يعني مش هيحسب تاني غير لو users أو searchQuery اتغيروا
const filteredUsers = computed(() => {
  // لو مفيش بحث، رجع كله
  if (!searchQuery.value) return users.value;
  
  // غير كده، فلتر
  const query = searchQuery.value.toLowerCase();
  return users.value.filter(user =>
    user.name.toLowerCase().includes(query) ||
    user.email.toLowerCase().includes(query)
  );
});

// Watch (Side Effect للتجربة فقط)
watch(searchQuery, (newValue) => {
  console.log("User is typing:", newValue);
  // شلنا الـ fetchUsers من هنا عشان منعملش request مع كل حرف
});
</script>

<template>
  <div class="user-list">
    <h1>Users Directory</h1>

    <div class="search-box">
      <input 
        type="text" 
        v-model="searchQuery" 
        placeholder="Search by name or email..."
      >
      <p v-if="searchQuery">Found: {{ filteredUsers.length }} users</p>
    </div>

    <div v-if="loading">⏳ Loading data...</div>
    <div v-else-if="error" class="error">❌ {{ error }}</div>

    <ul v-else>
      <li v-for="user in filteredUsers" :key="user.id">
        <strong><RouterLink :to="{ name: 'user-details', params: { id: user.id } }">
  {{ user.name }}
</RouterLink></strong> <br>
        <small>{{ user.email }}</small>
      </li>
    </ul>
    
    <p v-if="!loading && !error && filteredUsers.length === 0 && users.length > 0">
      No users found matching "{{ searchQuery }}"
    </p>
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