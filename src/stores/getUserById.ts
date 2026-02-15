import { defineStore } from "pinia";
import { ref } from "vue";

export const useGetUserByIdStore = defineStore("getUserById", () => {
  const user = ref<{
    id: number;
    name: string;
    email: string;
    phone: string;
    website: string;
    company: { name: string };
    address: { street: string; city: string; zipcode: string };
  } | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchUserById(id: number) {
    if (user.value && user.value.id === id) return;

    loading.value = true;
    error.value = null;
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
      );
      if (!res.ok) throw new Error("Error fetching users");
      user.value = await res.json();
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  return { user, loading, error, fetchUserById };
});
