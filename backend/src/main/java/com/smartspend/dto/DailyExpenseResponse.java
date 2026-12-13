
package com.smartspend.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class DailyExpenseResponse {

    private LocalDate expenseDate;
    private BigDecimal totalAmount;

    public DailyExpenseResponse(LocalDate expenseDate, BigDecimal totalAmount) {
        this.expenseDate = expenseDate;
        this.totalAmount = totalAmount;
    }

    public LocalDate getExpenseDate() {
        return expenseDate;
    }

    public BigDecimal getTotalAmount() {
        return totalAmount;
    }
}
