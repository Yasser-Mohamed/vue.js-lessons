<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router"; // ضفنا useRouter

const route = useRoute();
const router = useRouter(); // عشان زرار الرجوع

// تعريف الـ State
const user = ref<any>(null); // اختصرت النوع هنا للشرح، بس كودك في الأنواع ممتاز
const loading = ref(false);
const error = ref<string | null>(null);

// دالة الـ Fetch (خليناها تقبل ID كـ Parameter)
async function fetchUser(id: string | string[]) {
  loading.value = true;
  error.value = null;
  user.value = null; // تصفير اليوزر القديم عشان مايظهرش واحنا بنحمل الجديد
  
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!response.ok) throw new Error("Failed to fetch user");
    user.value = await response.json();
  } catch (err: any) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

// 1. التشغيل عند البداية (زي ما أنت عملت)
onMounted(() => {
  const id = route.params.id;
  if (id) {
    fetchUser(id);
  }
});
watch(
  () => route.params.id, 
  (newId) => {
    if (newId) fetchUser(newId);
  }
);

// دالة الرجوع
function goBack() {
  router.back(); // أو router.push('/')
}
</script>

<template>
  <div class="container">
    <button @click="goBack" class="back-btn">⬅ Back to List</button>

    <div v-if="loading" class="loading">⏳ Loading user data...</div>
    
    <div v-else-if="error" class="error">❌ {{ error }}</div>
    
    <div v-else-if="user" class="user-card">
      <h1>{{ user.name }}</h1>
      <div class="info">
        <p><strong>📧 Email:</strong> {{ user.email }}</p>
        <p><strong>📞 Phone:</strong> {{ user.phone }}</p>
        <p><strong>🌐 Website:</strong> {{ user.website }}</p>
        <p><strong>🏢 Company:</strong> {{ user.company?.name }}</p>
        <hr>
        <p><strong>📍 Address:</strong> {{ user.address?.street }}, {{ user.address?.city }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container { max-width: 600px; margin: 20px auto; font-family: sans-serif; }
.back-btn { background: #eee; border: none; padding: 10px 20px; cursor: pointer; margin-bottom: 20px; border-radius: 4px; }
.back-btn:hover { background: #ddd; }
.user-card { border: 1px solid #ddd; padding: 20px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
.error { color: red; background: #fee; padding: 10px; border-radius: 4px; }
.loading { font-size: 1.2em; color: #666; }
</style>