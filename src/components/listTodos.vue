<template>
    <div>
        <h1 class="text-xl font-bold">Todos</h1>
        <TodoItem v-for="todo in store.retunTodos" :todo="todo" v-if="store.retunTodos.length > 0" :key="todo.id"/>
        <div v-else>Todo list empty</div>
    </div>
</template>

<script setup lang="ts">
import { useTodoStore } from '@/stores/todo.store';
import TodoItem from './todoItem.vue';

const store = useTodoStore();
</script>

<style scoped>

</style>