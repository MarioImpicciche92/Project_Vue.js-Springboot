<script setup lang="ts">
  import { onMounted } from 'vue';
import CreateTodo from './components/createTodo.vue';
  import ListTodos from './components/listTodos.vue';
import { useTodoStore } from './stores/todo.store';

  const store = useTodoStore();
  

  onMounted(() => {
    store.getTodos();
  })
</script>
  
<template>
  <div class="container mx-auto py-5">
    <CreateTodo class="mb-8"/>
    <ListTodos />
  </div>
</template>

<style scoped></style>
