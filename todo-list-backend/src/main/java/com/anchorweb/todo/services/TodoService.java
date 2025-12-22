package com.anchorweb.todo.services;

import org.springframework.stereotype.Service;

import com.anchorweb.todo.models.Todo;
import com.anchorweb.todo.repositories.TodoRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class TodoService {
    private final TodoRepository todoRepository;

    public void create(Todo todo) {
        todoRepository.save(todo);
    }

    public Iterable<Todo> getAll() {
        return todoRepository.findAll();
    }

    
}
