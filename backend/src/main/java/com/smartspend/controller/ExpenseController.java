
package com.smartspend.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.smartspend.dto.ExpenseRequest;
import com.smartspend.dto.ExpenseResponse;
import com.smartspend.dto.CategoryExpenseResponse;
import com.smartspend.dto.DailyExpenseResponse;
import com.smartspend.entity.User;
import com.smartspend.service.ExpenseService;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    private final ExpenseService expenseService;

    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    // Add expense
    @PostMapping
    public ResponseEntity<ExpenseResponse> addExpense(
            @Valid @RequestBody ExpenseRequest request,
            @AuthenticationPrincipal User user) {

        ExpenseResponse response =
                expenseService.addExpense(request, user);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    // Get all expenses
    @GetMapping
    public ResponseEntity<List<ExpenseResponse>> getAllExpenses(
            @AuthenticationPrincipal User user) {

        List<ExpenseResponse> expenses =
                expenseService.getAllExpenses(user);

        return ResponseEntity.ok(expenses);
    }

    // Category-wise expense summary
    @GetMapping("/category-summary")
    public ResponseEntity<List<CategoryExpenseResponse>>
            getExpensesByCategory(
                    @AuthenticationPrincipal User user) {

        List<CategoryExpenseResponse> summary =
                expenseService.getExpensesByCategory(user);

        return ResponseEntity.ok(summary);
    }

    // Daily expense summary within a date range
    @GetMapping("/daily-summary")
    public ResponseEntity<List<DailyExpenseResponse>> getDailyExpenseTotals(
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate,
            @AuthenticationPrincipal User user) {

        if (startDate == null || endDate == null || endDate.isBefore(startDate)) {
            throw new IllegalArgumentException(
                    "Invalid date range. End date must not be before start date.");
        }

        List<DailyExpenseResponse> summary =
                expenseService.getDailyExpenseTotals(
                        user, startDate, endDate.plusDays(1));

        return ResponseEntity.ok(summary);
    }

    // Update expense
    @PutMapping("/{id}")
    public ResponseEntity<ExpenseResponse> updateExpense(
            @PathVariable Long id,
            @Valid @RequestBody ExpenseRequest request,
            @AuthenticationPrincipal User user) {

        ExpenseResponse response =
                expenseService.updateExpense(id, request, user);

        return ResponseEntity.ok(response);
    }

    // Delete expense
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExpense(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {

        expenseService.deleteExpense(id, user);

        return ResponseEntity.noContent().build();
    }
}
