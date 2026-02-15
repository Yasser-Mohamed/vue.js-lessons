import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { User } from "../types/User";

export const useUserStore = defineStore("users", () => {
  const usersList = ref<User[]>([]);
  const loading = ref(false);
  
  async function fetchUsers() {
    if (usersList.value.length > 0) return;
    loading.value = true;
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      usersList.value = data as User[];
    } catch (error) {
      console.error(error);
    } finally {
      loading.value = false;
    }
  }

  async function fetchUserById(id: number) {
    if (usersList.value.find((user) => user.id === id)) return;
    loading.value = true;
    try {
      const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!res.ok) throw new Error("User not found");
      const data = await res.json();
      usersList.value = [...usersList.value, data as User];
    } catch (error) {
      console.error(error);
    } finally {
      loading.value = false;
    }
  }

  return {
    usersList,
    loading,
    fetchUsers,
    fetchUserById,
  };
});
