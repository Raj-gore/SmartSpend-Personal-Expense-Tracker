
package com.smartspend.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class IncomeResponse {

    private Long id;
    private BigDecimal amount;
    private String description;
    private String category;
    private LocalDate incomeDate;

    public IncomeResponse(Long id, BigDecimal amount,
            String description, String category,
            LocalDate incomeDate) {

        this.id = id;
        this.amount = amount;
        this.description = description;
        this.category = category;
        this.incomeDate = incomeDate;
    }

    public Long getId() {
        return id;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public String getDescription() {
        return description;
    }

    public String getCategory() {
        return category;
    }

    public LocalDate getIncomeDate() {
        return incomeDate;
    }
}
