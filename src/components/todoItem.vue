<template>
    <div class="flex items-center border border-green-200 p-2" :class="{active: todo.done}">
        <div class="flex-grow flex" v-if="!isEdit">
            <div class="pr-2">{{ todo.title }}</div>
            <div class="pr-2">{{ todo.description }}</div>
        </div>
        <div class="flex-grow flex cols-3" v-else>
            <div class="grid grid-cols-3 gap-2 w-full">
                <input type="text" v-model="editTodo.title" name="title"/>
                <input type="text" v-model="editTodo.description" name="description"/>
                <input type="checkbox" v-model="editTodo.done" name="done"/>
            </div>
        </div>
        <div class="pr-2">
            <button class="btn mr-2" @click="updateTodo()" v-if="!isEdit">Update</button>
            <button class="btn mr-2" @click="saveTodo()" v-else>Save</button>

            <button class="btn" @click="deleteTodo(todo.id)">Delete</button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useTodoStore } from '@/stores/todo.store';
import { reactive, ref } from 'vue';


const isEdit = ref(false);

import type Todo from '@/models/Todo';
const props = defineProps<{
    todo: Todo
}>()

const editTodo = reactive({
    title: props.todo.title,
    description: props.todo.description,
    done: props.todo.done
});

const store = useTodoStore();

const deleteTodo = async (id: string) => {
    console.log("Deleting todo with id:", id);
    store.deleteTodo(id);
} 

const updateTodo = async () => {
    isEdit.value = true;
}

const saveTodo = async () => {
    isEdit.value = false;

    console.log("Saving todo with id:", props.todo.id);
    const updatedTodo: Todo = {
        ...props.todo,
        title: editTodo.title,
        description: editTodo.description,
        done: editTodo.done
    };

    store.updateTodo(updatedTodo);
}

</script>

<style scoped>

</style>