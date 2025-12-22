<template>
    <div class="flex items-center border border-green-200 p-2" :class="{active: todo.done}">
        <div class="pr-2">{{ todo.title }}</div>
        <div class="pr-2">{{ todo.description }}</div>
        <div class="pr-2">
            <button class="btn mr-2">Update</button>
            <button class="btn">Delete</button>
        </div>
    </div>
</template>

<script setup lang="ts">
import type Todo from '@/models/Todo';

defineProps<{
    todo: Todo
}>()
</script>

<style scoped>

</style>