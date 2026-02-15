<template>
  <div class="card">
    <header v-if="$slots.header">
      <slot name="header"></slot>
    </header>

    <div class="card-body">
      <slot></slot>
    </div>

    <footer v-if="$slots.footer">
      <slot name="footer"></slot>
    </footer>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #ddd;
  border-radius: 12px;
  background: white;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  max-width: 600px;
  margin: 20px auto;
}

header {
  background: #f8f9fa;
  padding: 15px 20px;
  border-bottom: 1px solid #eee;
  font-weight: bold;
  font-size: 1.2rem;
}

.card-body {
  padding: 20px;
}

footer {
  background: #f8f9fa;
  padding: 10px 20px;
  border-top: 1px solid #eee;
  text-align: right; /* الزرار يجي يمين */
}
</style>
