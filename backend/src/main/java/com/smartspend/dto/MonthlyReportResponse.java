
package com.smartspend.dto;

import java.math.BigDecimal;

public class MonthlyReportResponse {

    private String month;
    private BigDecimal totalIncome;
    private BigDecimal totalExpenses;

    public MonthlyReportResponse(
            String month,
            BigDecimal totalIncome,
            BigDecimal totalExpenses) {

        this.month = month;
        this.totalIncome = totalIncome;
        this.totalExpenses = totalExpenses;
    }

    public String getMonth() {
        return month;
    }

    public BigDecimal getTotalIncome() {
        return totalIncome;
    }

    public BigDecimal getTotalExpenses() {
        return totalExpenses;
    }
}
