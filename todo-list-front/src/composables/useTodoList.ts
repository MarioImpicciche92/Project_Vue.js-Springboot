import type Todo from '@/models/Todo'
import axios from 'axios'

export const useTodoList = () => {
    const create = (todo: Todo) => {
        try{
            axios.post("/api/todos", todo);
        } catch(e) {
            console.log(e);
        }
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


    return { create, list }
}