package com.novacart.category.controller;

import com.novacart.category.entity.Category;
import com.novacart.category.repository.CategoryRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {
    private final CategoryRepository repository;
    public CategoryController(CategoryRepository repository) { this.repository = repository; }

    @GetMapping
    public List<Category> all() { return repository.findAll(); }

    @GetMapping("/{id}")
    public Category one(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Category not found"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Category create(@RequestBody Category category) { category.setActive(true); return repository.save(category); }

    @PutMapping("/{id}")
    public Category update(@PathVariable Long id, @RequestBody Category input) {
        Category current = one(id);
        current.setName(input.getName());
        current.setDescription(input.getDescription());
        current.setImageUrl(input.getImageUrl());
        current.setActive(input.isActive());
        return repository.save(current);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { repository.delete(one(id)); }
}
