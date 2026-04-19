import { useTodoList } from "@/composables/useTodoList";
import type Todo from "@/models/Todo";
import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useTodoStore = defineStore("todos", () => {
    const {create, list,remove, update} = useTodoList();

    const todos = ref<Todo[]>([]);
    const todosLoaded = ref(false);

    const createTodo = async (todo: Todo) => {
        const result = await create(todo);
        todos.value.push(result);
        todosLoaded.value = true;
    }

    const getTodos = async () => {
        todos.value = await list();
    }

    const deleteTodo = async (id :String) => {
        const isRemoved = await remove(id);
        if(isRemoved) {
            console.log("ID da rimuovere:", id);
        console.log("ID nel primo todo:", todos.value[0]);
            todos.value = [...todos.value.filter(todo => todo.id !== id)];
        }
    };

    const retunTodos = computed(() => todos.value);
    
    const updateTodo= async (updatedTodo: Todo) => {
        // Qui updatedTodo è l'OGGETTO COMPLETO che contiene anche l'ID
        // la mia domanda come recupera l'id nell'oggetto updatedTodo? 
        const result = await update(updatedTodo);
        todos.value = [...todos.value.filter(todo => todo.id !== updatedTodo.id), result];
    }

    return { todos, todosLoaded, createTodo, getTodos, deleteTodo, updateTodo , retunTodos  };
});