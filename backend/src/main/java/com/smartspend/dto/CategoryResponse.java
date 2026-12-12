package com.smartspend.dto;

import com.smartspend.enums.CategoryType;

public class CategoryResponse {

    private Long id;
    private String name;
    private CategoryType type;

    public CategoryResponse(Long id, String name, CategoryType type) {
        this.id = id;
        this.name = name;
        this.type = type;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public CategoryType getType() {
        return type;
    }
}