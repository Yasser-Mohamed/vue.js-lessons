<script setup lang="ts">
import { onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router"; // ضفنا useRouter
import { storeToRefs } from "pinia"; // عشان نحافظ على الـ Reactivity
import { useGetUserByIdStore } from "../../stores/getUserById";
import BaseCard from "../../components/BaseCard.vue";
const route = useRoute();
const router = useRouter(); // عشان زرار الرجوع

const store = useGetUserByIdStore();
const { user, loading, error } = storeToRefs(store);
const { fetchUserById } = store;

console.log(user.value);
// 1. التشغيل عند البداية (زي ما أنت عملت)
onMounted(() => {
  const id = route.params.id;
  if (id) {
    fetchUserById(Number(id));
  }
});
watch(
  () => route.params.id,
  (newId) => {
    if (newId) fetchUserById(Number(newId));
  },
);

// دالة الرجوع
function goBack() {
  router.back(); // أو router.push('/')
}
</script>

<template>
  <div class="container">
    <BaseCard v-if="loading" class="loading">⏳ Loading user data...</BaseCard>
    <BaseCard v-else-if="error" class="error">❌ {{ error }}</BaseCard>
    <BaseCard v-else>
      <template #header>
        <h1>{{ user?.name }}</h1>
      </template>

      <template #default>
        <div class="info">
          <p><strong>📧 Email:</strong> {{ user?.email }}</p>
          <p><strong>📞 Phone:</strong> {{ user?.phone }}</p>
          <p><strong>🌐 Website:</strong> {{ user?.website }}</p>
          <p><strong>🏢 Company:</strong> {{ user?.company?.name }}</p>
          <hr />
          <p>
            <strong>📍 Address:</strong> {{ user?.address?.street }},
            {{ user?.address?.city }}
          </p>
        </div>
      </template>
      <template #footer>
        <button @click="goBack" class="back-btn">⬅ Back to List</button>
      </template>
    </BaseCard>
  </div>
</template>

<style scoped>
.container {
  max-width: 600px;
  margin: 20px auto;
  font-family: sans-serif;
}
.back-btn {
  background: #eee;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  margin-bottom: 20px;
  border-radius: 4px;
}
.back-btn:hover {
  background: #ddd;
}
.user-card {
  border: 1px solid #ddd;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}
.error {
  color: red;
  background: #fee;
  padding: 10px;
  border-radius: 4px;
}
.loading {
  font-size: 1.2em;
  color: #666;
}
</style>
