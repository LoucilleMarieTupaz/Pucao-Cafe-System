package com.pucaocafe.backend.menu;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/menu")
public class MenuController {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    public MenuController(CategoryRepository categoryRepository, ProductRepository productRepository) {
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
    }

    @GetMapping("/categories")
    public List<Category> getCategories() {
        return categoryRepository.findAllByOrderBySortOrderAscCategoryIDAsc();
    }

    @PostMapping("/categories")
    public Category createCategory(@RequestBody Category category) {
        return categoryRepository.save(category);
    }

    @GetMapping("/products")
    public List<Product> getProducts() {
        return productRepository.findByIsArchivedFalseOrderByCategoryIDAscProductIDAsc();
    }

    @PostMapping("/products")
    public Product createProduct(@RequestBody Product product) {
        if (product.getIsArchived() == null) product.setIsArchived(false);
        if (product.getIsAvailable() == null) product.setIsAvailable(true);
        if (product.getImageURL() == null) product.setImageURL("");
        if (product.getDescription() == null) product.setDescription("");
        return productRepository.save(product);
    }

    @PutMapping("/products/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable Long id, @RequestBody Product updated) {
        return productRepository.findById(id)
                .map(existing -> {
                    existing.setCategoryID(updated.getCategoryID());
                    existing.setName(updated.getName());
                    existing.setDescription(updated.getDescription() != null ? updated.getDescription() : "");
                    existing.setPrice(updated.getPrice());
                    existing.setIsAvailable(updated.getIsAvailable() != null ? updated.getIsAvailable() : existing.getIsAvailable());
                    existing.setImageURL(updated.getImageURL() != null ? updated.getImageURL() : existing.getImageURL());
                    existing.setSubheading(updated.getSubheading());
                    return ResponseEntity.ok(productRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/products/{id}/availability")
    public ResponseEntity<Product> toggleAvailability(@PathVariable Long id, @RequestBody Map<String, Boolean> body) {
        return productRepository.findById(id)
                .map(existing -> {
                    Boolean available = body.get("isAvailable");
                    existing.setIsAvailable(available != null ? available : !existing.getIsAvailable());
                    return ResponseEntity.ok(productRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/products/{id}")
    public ResponseEntity<Void> archiveProduct(@PathVariable Long id) {
        return productRepository.findById(id)
                .map(existing -> {
                    existing.setIsArchived(true);
                    productRepository.save(existing);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
