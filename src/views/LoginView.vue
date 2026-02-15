<!-- login view -->
<template>
  <div class="login-container">
    <h1>Login</h1>
    <form>
      <div class="form-group">
        <label for="username">Username</label>
        <input type="text" id="username"/>
      </div>
      <div class="form-group">
        <label for="password">Password</label>
        <input type="password" id="password"/>
      </div>
      <button type="submit">Login</button>
    </form>
  </div>
</template>
<script setup lang="ts">
</script>
<style scoped>
.login-container {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
}
</style>
