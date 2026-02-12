<script setup lang="ts">
import { RouterLink } from 'vue-router';

</script>

<template>
  <div>
    <!-- navbar -->
    <nav>
      <h1>My Vue App</h1>
      <ul>
        <li><router-link to="/">Home</router-link></li>
        <li><router-link to="/about">About</router-link></li>
      </ul>
    </nav>
    <RouterView />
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