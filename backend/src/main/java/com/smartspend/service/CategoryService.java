
package com.smartspend.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.smartspend.dto.CategoryRequest;
import com.smartspend.dto.CategoryResponse;
import com.smartspend.entity.Category;
import com.smartspend.entity.User;
import com.smartspend.repository.CategoryRepository;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public CategoryResponse addCategory(CategoryRequest request, User user) {

        boolean exists = categoryRepository.existsByNameIgnoreCaseAndTypeAndUser_Id(
                request.getName().trim(),
                request.getType(),
                user.getId());

        if (exists) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Category already exists");
        }

        Category category = new Category();
        category.setName(request.getName().trim());
        category.setType(request.getType());
        category.setUser(user);

        Category savedCategory = categoryRepository.save(category);

        return convertToResponse(savedCategory);
    }

    public List<CategoryResponse> getAllCategories(User user) {

        List<Category> categories =
                categoryRepository.findAllByUser_Id(user.getId());

        return categories.stream()
                .map(this::convertToResponse)
                .toList();
    }

    public CategoryResponse updateCategory(
            Long categoryId,
            CategoryRequest request,
            User user) {

        Category category = categoryRepository
                .findByIdAndUser_Id(categoryId, user.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Category not found"));

        String updatedName = request.getName().trim();

        boolean duplicateExists =
                categoryRepository.existsByNameIgnoreCaseAndTypeAndUser_Id(
                        updatedName,
                        request.getType(),
                        user.getId());

        if (duplicateExists
                && !(category.getName().equalsIgnoreCase(updatedName)
                && category.getType() == request.getType())) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Category already exists");
        }

        category.setName(updatedName);
        category.setType(request.getType());

        Category updatedCategory = categoryRepository.save(category);

        return convertToResponse(updatedCategory);
    }

    public void deleteCategory(Long categoryId, User user) {

        Category category = categoryRepository
                .findByIdAndUser_Id(categoryId, user.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Category not found"));

        categoryRepository.delete(category);
    }

    private CategoryResponse convertToResponse(Category category) {
        return new CategoryResponse(
                category.getId(),
                category.getName(),
                category.getType());
    }
}
