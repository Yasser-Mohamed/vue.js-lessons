<script setup lang="ts">
import { ref } from 'vue'
import TodoItem from './components/TodoItem.vue'

const newTodo = ref('')
const todos = ref([
  { id: 1, text: 'Learn Vue Basics', done: false },
  { id: 2, text: 'Build a Todo App', done: true }
])

function addTodo() {
  if (!newTodo.value.trim()) return; 

  todos.value.push({
    id: Date.now(),
    text: newTodo.value,
    done: false
  });

  newTodo.value = '';
}

function removeTodo(id: number) {
  // طريقة أحدث وأشيك للمسح
  todos.value = todos.value.filter(t => t.id !== id);
}

function toggleTodo(id: number) {
  const todo = todos.value.find(t => t.id === id);
  if (todo) {
    todo.done = !todo.done;
  }
}
</script>

<template>
  <div class="container">
    <h1>Vue Todo List</h1>
    
    <div class="input-group">
      <input 
        v-model="newTodo" 
        @keyup.enter="addTodo"
        placeholder="Add a new task..."
      >
      <button @click="addTodo">Add</button>
    </div>

    <ul>
      <TodoItem
        v-for="todo in todos" 
        :key="todo.id"
        :todo="todo"
        @delete-item="removeTodo" 
        @toggle-item="toggleTodo"
      />
    </ul>
    
    <p v-if="todos.length === 0">No tasks yet! 🎉</p>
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