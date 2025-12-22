package com.anchorweb.todo.controllers;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.anchorweb.todo.models.Todo;
import com.anchorweb.todo.services.TodoService;

import lombok.RequiredArgsConstructor;



@RestController
@RequestMapping("/api/todos")
@RequiredArgsConstructor
public class TodoController {
    private final TodoService todoService;

    @PostMapping
    public void create(@RequestBody Todo todo) {
        todoService.create(todo);
    }

    @GetMapping
    public Iterable<Todo> getList() {
        return todoService.getAll();
    }
    
    
    
}
