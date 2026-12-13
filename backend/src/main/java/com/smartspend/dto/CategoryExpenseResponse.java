
package com.smartspend.dto;

import java.math.BigDecimal;

public class CategoryExpenseResponse {

    private String category;
    private BigDecimal totalAmount;

    public CategoryExpenseResponse(
            String category,
            BigDecimal totalAmount) {
        this.category = category;
        this.totalAmount = totalAmount;
    }

    public String getCategory() {
        return category;
    }

    public BigDecimal getTotalAmount() {
        return totalAmount;
    }
}
