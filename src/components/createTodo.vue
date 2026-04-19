<template>
    <form @submit.prevent="createTodo()">
        <div class="flex flex-col mb-3">
            <label for="title" class="font-bold mb-2">Firstname</label>
            <input type="text" id="title" v-model="todo.title" class="border rounded-sm">
        </div>
        <div class="flex flex-col mb-3">
            <label for="description" class="font-bold mb-2">Lastname</label>
            <input type="text" id="description" v-model="todo.description" class="border rounded-sm">
        </div>
        <div class="mb-3">
            <input type="checkbox" id="done" v-model="todo.done" class="mr-2">Completed
        </div>
        <button type="submit" @click.prevent="createTodo()" class="btn">Create</button>
    </form>
</template>

<script setup lang="ts">
import type Todo from '@/models/Todo';
import { useTodoStore } from '@/stores/todo.store';
import { reactive } from 'vue';

 const todo = reactive<Todo>({
    id: "",
    title: '',
    description: '',
    done: false,
});

const store = useTodoStore();


const createTodo = () => {
    store.createTodo({...todo});
    todo.title = '';
    todo.description = '';
    todo.done = false;
};

</script>

<style scoped>

</style>