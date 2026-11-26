
package com.novacart.product.controller;

import com.novacart.category.entity.Category;
import com.novacart.category.repository.CategoryRepository;
import com.novacart.product.entity.Product;
import com.novacart.auth.controller.AuthController;
import com.novacart.auth.repository.StoreUserRepository;
import com.novacart.product.repository.ProductRepository;

import jakarta.servlet.http.HttpSession;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final CategoryRepository categories;
    private final ProductRepository repository;
    private final StoreUserRepository users;

    public ProductController(
            ProductRepository repository,
            StoreUserRepository users,
            CategoryRepository categories) {

        this.repository = repository;
        this.users = users;
        this.categories = categories;
    }

    // GET ALL PRODUCTS
    @GetMapping
    public List<Product> all(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String category,
            HttpSession session) {

        Object userId = session.getAttribute("NOVACART_USER_ID");

        if (userId instanceof Long id &&
                users.findById(id)
                        .map(u -> "ADMIN".equals(u.getRole()))
                        .orElse(false)) {

            return repository.findAll();
        }

        return repository.search(
                blankToNull(q),
                blankToNull(category)
        );
    }

    // GET FEATURED PRODUCTS
    @GetMapping("/featured")
    public List<Product> featured() {
        return repository.findByFeaturedTrueAndActiveTrue();
    }

    // GET SINGLE PRODUCT
    @GetMapping("/{id}")
    public Product one(@PathVariable Long id) {

        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Product not found"
                ));
    }

    // CREATE PRODUCT
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Product create(
            @RequestBody Product product,
            HttpSession session) {

        requireAdmin(session);

        product.setCategory(resolveCategory(product));

        return repository.save(product);
    }

    // UPDATE PRODUCT
    @PutMapping("/{id}")
    public Product update(
            @PathVariable Long id,
            @RequestBody Product input,
            HttpSession session) {

        requireAdmin(session);

        Product p = one(id);

        p.setName(input.getName());
        p.setDescription(input.getDescription());
        p.setPrice(input.getPrice());
        p.setOriginalPrice(input.getOriginalPrice());
        p.setRating(input.getRating());
        p.setSku(input.getSku());
        p.setStock(input.getStock());
        p.setFeatured(input.isFeatured());
        p.setActive(input.isActive());
        p.setImageUrl(input.getImageUrl());
        p.setCategory(resolveCategory(input));

        return repository.save(p);
    }

    // DELETE PRODUCT
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
            @PathVariable Long id,
            HttpSession session) {

        requireAdmin(session);

        repository.delete(one(id));
    }

    // CHECK ADMIN PERMISSION
    private void requireAdmin(HttpSession session) {

        if (!"ADMIN".equals(
                AuthController.currentUser(session, users).getRole())) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Administrator access required"
            );
        }
    }

    // FIND EXISTING CATEGORY (CASE-INSENSITIVE)
    private Category resolveCategory(Product input) {

        if (input.getCategory() == null ||
                input.getCategory().getName() == null ||
                input.getCategory().getName().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please select a product category"
            );
        }

        String categoryName = input.getCategory().getName().trim();

        return categories.findByNameIgnoreCase(categoryName)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Category not found: " + categoryName
                ));
    }

    // CLEAN SEARCH INPUT
    private String blankToNull(String value) {

        return value == null || value.isBlank()
                ? null
                : value.trim();
    }
}
