import type Todo from '@/models/Todo'
import axios from 'axios'
import { ref } from 'vue'    


export const useTodoList = () => {

    const create = async (todo: Todo) => {
        const { data } = await axios.post<Todo>("/api/todos", todo);
        return data;
    }

    const list = async (): Promise<Todo[]> => {
        try{
            const { data } = await axios.get<Todo[]>("/api/todos");
            return data;
        } catch(e) {
            console.log(e);
        }
        return [];
    }

   const remove = async (id: String): Promise<boolean> => {
            const { data } = await axios.delete<boolean>(`/api/todos/${id}`);
            return data;
    }

    const update = async (todo: Todo): Promise<Todo> => {
        const { data } = await axios.put<Todo>(`/api/todos/${todo.id}`, todo);
        return data;
    }

    return { create, list, remove, update }
}