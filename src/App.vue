<!-- src/App.vue -->
<template>
  <main>
    <h1>Aplikasi Cuaca Sederhana</h1>
    <WeatherTable />
  </main>
</template>

<script setup>
import WeatherTable from './components/WeatherTable.vue';
</script>

<style>
:root {
  color-scheme: light;
}

body {
  margin: 0;
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, 'Helvetica Neue', Arial;
}

main {
  padding: 24px;
}

h1 {
  margin-top: 0;
  text-align: center;
}
</style>
