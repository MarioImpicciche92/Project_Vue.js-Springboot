package com.anchorweb.todo.repositories;

import java.util.UUID;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import com.anchorweb.todo.models.Todo;

@Repository
public interface TodoRepository extends CrudRepository<Todo, UUID> {
    
}
    
