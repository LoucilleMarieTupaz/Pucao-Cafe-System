package com.pucaocafe.backend.Service;

import com.pucaocafe.backend.Entity.Category;
import com.pucaocafe.backend.Entity.Product;
import com.pucaocafe.backend.Repository.CategoryRepository;
import com.pucaocafe.backend.Repository.ProductRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class MenuService {
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    public MenuService(CategoryRepository categoryRepository, ProductRepository productRepository) {
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
    }

    public List<Category> getCategories() {
        return categoryRepository.findAllByOrderBySortOrderAscCategoryIDAsc();
    }

    public Category createCategory(Category category) {
        return categoryRepository.save(category);
    }

    public List<Product> getProducts() {
        return productRepository.findByIsArchivedFalseOrderByCategoryIDAscProductIDAsc();
    }

    public Product createProduct(Product product) {
        if (product.getIsArchived() == null) product.setIsArchived(false);
        if (product.getIsAvailable() == null) product.setIsAvailable(true);
        if (product.getImageURL() == null) product.setImageURL("");
        if (product.getDescription() == null) product.setDescription("");
        return productRepository.save(product);
    }

    public ResponseEntity<Product> updateProduct(Long id, Product updated) {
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

    public ResponseEntity<Product> toggleAvailability(Long id, Map<String, Boolean> body) {
        return productRepository.findById(id)
                .map(existing -> {
                    Boolean available = body.get("isAvailable");
                    existing.setIsAvailable(available != null ? available : !existing.getIsAvailable());
                    return ResponseEntity.ok(productRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    public ResponseEntity<Void> archiveProduct(Long id) {
        return productRepository.findById(id)
                .map(existing -> {
                    existing.setIsArchived(true);
                    productRepository.save(existing);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
