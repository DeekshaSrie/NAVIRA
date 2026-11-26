package com.novacart.config;

import com.novacart.category.entity.Category;
import com.novacart.category.repository.CategoryRepository;
import com.novacart.product.entity.Product;
import com.novacart.product.repository.ProductRepository;
import com.novacart.auth.entity.StoreUser;
import com.novacart.auth.repository.StoreUserRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedStore(
            CategoryRepository categories,
            ProductRepository products,
            StoreUserRepository users,
            PasswordEncoder encoder,

            @Value("${NAVIRA_ADMIN_EMAIL:}") String adminEmail,
            @Value("${NAVIRA_ADMIN_PASSWORD:}") String adminPassword,
            @Value("${NAVIRA_RESET_ADMIN_PASSWORD:false}") boolean resetAdminPassword) {

        return args -> {

            // Validate administrator environment variables
            if (adminEmail == null || adminEmail.isBlank()
                    || adminPassword == null || adminPassword.isBlank()) {

                throw new IllegalStateException(
                        "Administrator credentials must be configured using environment variables.");
            }

            // Find existing administrator
            StoreUser admin = users.findByEmailIgnoreCase(adminEmail.trim()).orElse(null);

            if (admin == null) {

                // Create administrator only if account does not exist
                admin = new StoreUser();
                admin.setName("NAVIRA Administrator");
                admin.setEmail(adminEmail.trim().toLowerCase());
                admin.setPasswordHash(encoder.encode(adminPassword));
                admin.setRole("ADMIN");

                users.save(admin);

            } else {

                boolean changed = false;

                if (!"ADMIN".equalsIgnoreCase(admin.getRole())) {
                    admin.setRole("ADMIN");
                    changed = true;
                }

                // Reset password only when explicitly enabled
                if (resetAdminPassword) {
                    admin.setPasswordHash(encoder.encode(adminPassword));
                    changed = true;
                }

                if (changed) {
                    users.save(admin);
                }
            }

            // Seed categories
            if (categories.count() == 0) {

                saveCategory(categories, "Electronics",
                        "Smart tech and everyday essentials",
                        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900");

                saveCategory(categories, "Fashion",
                        "Modern looks for every day",
                        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900");

                saveCategory(categories, "Home & Living",
                        "Make your space feel like you",
                        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900");

                saveCategory(categories, "Beauty",
                        "Your daily ritual, elevated",
                        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900");

                saveCategory(categories, "Sports",
                        "Move better, go further",
                        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900");
            }

            // Seed products
            if (products.count() == 0) {

                addProduct(products, categories, "Studio Wireless Headphones",
                        "Immersive sound, soft-touch comfort and 40-hour battery life.",
                        6499, 8999, 4.8, "Electronics",
                        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000",
                        "AUDIO-001", true);

                addProduct(products, categories, "Everyday Runner Sneakers",
                        "Lightweight cushioning with a clean, versatile silhouette.",
                        4299, 5999, 4.7, "Fashion",
                        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000",
                        "FASH-002", true);

                addProduct(products, categories, "Minimal Desk Lamp",
                        "Warm ambient lighting with a sculptural matte finish.",
                        2199, 2999, 4.6, "Home & Living",
                        "https://images.unsplash.com/photo-1507457379470-08b800bebc67?w=1000",
                        "HOME-003", false);

                addProduct(products, categories, "Daily Glow Skincare Set",
                        "A simple three-step routine for a fresh, hydrated feel.",
                        1899, 2499, 4.9, "Beauty",
                        "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1000",
                        "BEAU-004", true);

                addProduct(products, categories, "Performance Training Bottle",
                        "Double-wall insulated bottle for training and travel.",
                        999, 1499, 4.5, "Sports",
                        "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1000",
                        "SPRT-005", false);

                addProduct(products, categories, "Classic Chronograph Watch",
                        "A refined everyday timepiece with a brushed steel finish.",
                        7999, 10999, 4.7, "Fashion",
                        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000",
                        "FASH-006", true);

                addProduct(products, categories, "Everyday Travel Backpack",
                        "A durable backpack with practical storage for commuting and short trips.",
                        3599, 4499, 4.6, "Fashion",
                        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1000",
                        "FASH-007", false);

                addProduct(products, categories, "Smart Home Speaker",
                        "Room-filling audio in a compact, elegant form.",
                        3299, 3999, 4.4, "Electronics",
                        "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=1000",
                        "ELEC-008", true);
            }
        };
    }

    private void saveCategory(
            CategoryRepository repo,
            String name,
            String description,
            String image) {

        Category c = new Category();
        c.setName(name);
        c.setDescription(description);
        c.setImageUrl(image);
        c.setActive(true);

        repo.save(c);
    }

    private void addProduct(
            ProductRepository repo,
            CategoryRepository categories,
            String name,
            String description,
            double price,
            double oldPrice,
            double rating,
            String categoryName,
            String image,
            String sku,
            boolean featured) {

        Product p = new Product();

        p.setName(name);
        p.setDescription(description);
        p.setPrice(price);
        p.setOriginalPrice(oldPrice);
        p.setRating(rating);
        p.setImageUrl(image);
        p.setSku(sku);
        p.setStock(30);
        p.setFeatured(featured);
        p.setActive(true);
        p.setCategory(categories.findByName(categoryName).orElse(null));

        repo.save(p);
    }
}