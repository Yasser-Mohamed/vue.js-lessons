<script setup lang="ts">
// تعريف الـ Props
const props = defineProps<{
  todo: { id: number, text: string, done: boolean }
}>();

// تعريف الـ Emits
// دي الأحداث اللي الابن "بيصرخ" بيها للأب
const emit = defineEmits(['delete-item', 'toggle-item']);

// دالة مساعدة عشان ننظم الكود (اختياري)
function onDelete() {
  emit('delete-item', props.todo.id);
}
</script>

<template>
  <li>
    <input 
      type="checkbox" 
      :checked="todo.done" 
      @change="$emit('toggle-item', todo.id)"
    >
    
    <span :class="{ finished: todo.done }">
      {{ todo.text }}
    </span>
    
    <button @click="onDelete">Delete</button>
  </li>
</template>

<style scoped>
.finished {
  text-decoration: line-through;
  color: gray;
}
li {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}
</style>