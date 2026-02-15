<template>
    <div class="default-layout">
      <nav class="navbar">
        <h1>My App</h1>
        <div class="links">
          <router-link to="/">Home</router-link> |
          <router-link to="/about">About</router-link>
        </div>
      </nav>
      
      <main class="content">
        <slot />
      </main>
      
      <footer>
        © 2024 My Vue App
      </footer>
    </div>
  </template>
  
  <style scoped>
  .navbar { background: #333; color: white; padding: 1rem; display: flex; justify-content: space-between; }
  .links a { color: white; text-decoration: none; margin-left: 10px; }
  .content { padding: 20px; min-height: 80vh; }
  footer { text-align: center; padding: 10px; background: #f4f4f4; }
  </style>