import { useTodoList } from "@/composables/useTodoList";
import type Todo from "@/models/Todo";
import { defineStore } from "pinia";
import { computed, ref } from "vue";


export const useTodoStore = defineStore("todos", () => {
    const {create, list} = useTodoList();

    const todos = ref<Todo[]>([]);

    const createTodo = (todo: Todo) => {
        create(todo);
        todos.value.push(todo);
    }

    const getTodos = async () => {
        todos.value = await list();
    }

    const retunTodos = computed(() => todos.value);

    return { todos, createTodo, getTodos, retunTodos };
});