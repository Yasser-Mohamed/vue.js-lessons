<template>
    <div class="blank-layout">
      <slot />
    </div>
  </template>
  
  <style scoped>
  .blank-layout {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #f0f2f5;
  }
  </style>