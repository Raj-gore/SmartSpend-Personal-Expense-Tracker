package com.smartspend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.smartspend.entity.Category;
import com.smartspend.enums.CategoryType;

public interface CategoryRepository extends JpaRepository<Category, Long> {

    List<Category> findAllByUser_Id(Long userId);

    Optional<Category> findByIdAndUser_Id(Long categoryId, Long userId);

    boolean existsByNameIgnoreCaseAndTypeAndUser_Id(
            String name, CategoryType type, Long userId);
}