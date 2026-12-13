
package com.smartspend.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.smartspend.dto.ExpenseRequest;
import com.smartspend.dto.ExpenseResponse;
import com.smartspend.dto.CategoryExpenseResponse;
import com.smartspend.dto.DailyExpenseResponse;
import com.smartspend.entity.Expense;
import com.smartspend.entity.User;
import com.smartspend.repository.ExpenseRepository;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;

    public ExpenseService(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    // Add new expense
    public ExpenseResponse addExpense(ExpenseRequest request, User user) {

        Expense expense = new Expense();

        expense.setAmount(request.getAmount());
        expense.setDescription(request.getDescription());
        expense.setCategory(request.getCategory());
        expense.setExpenseDate(request.getExpenseDate());
        expense.setUser(user);

        Expense savedExpense = expenseRepository.save(expense);

        return convertToResponse(savedExpense);
    }

    // Get all expenses of a user
    public List<ExpenseResponse> getAllExpenses(User user) {

        List<Expense> expenses =
                expenseRepository.findAllByUser_Id(user.getId());

        return expenses.stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Update expense
    public ExpenseResponse updateExpense(
            Long expenseId,
            ExpenseRequest request,
            User user) {

        Expense expense = expenseRepository
                .findByIdAndUser_Id(expenseId, user.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Expense not found"));

        expense.setAmount(request.getAmount());
        expense.setDescription(request.getDescription());
        expense.setCategory(request.getCategory());
        expense.setExpenseDate(request.getExpenseDate());

        Expense updatedExpense = expenseRepository.save(expense);

        return convertToResponse(updatedExpense);
    }

    // Delete expense
    public void deleteExpense(Long expenseId, User user) {

        Expense expense = expenseRepository
                .findByIdAndUser_Id(expenseId, user.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Expense not found"));

        expenseRepository.delete(expense);
    }

    // Get total expenses grouped by category
    public List<CategoryExpenseResponse> getExpensesByCategory(User user) {

        List<Object[]> results =
                expenseRepository.getExpenseTotalsByCategory(user.getId());

        return results.stream()
                .map(result -> new CategoryExpenseResponse(
                        (String) result[0],
                        (BigDecimal) result[1]))
                .toList();
    }

    // Get daily expense totals within a date range
    public List<DailyExpenseResponse> getDailyExpenseTotals(
            User user,
            LocalDate startDate,
            LocalDate endDate) {

        List<Object[]> results = expenseRepository.getDailyExpenseTotals(
                user.getId(),
                startDate,
                endDate
        );

        return results.stream()
                .map(result -> new DailyExpenseResponse(
                        (LocalDate) result[0],
                        (BigDecimal) result[1]
                ))
                .toList();
    }

    // Convert Expense entity to ExpenseResponse
    private ExpenseResponse convertToResponse(Expense expense) {

        return new ExpenseResponse(
                expense.getId(),
                expense.getAmount(),
                expense.getDescription(),
                expense.getCategory(),
                expense.getExpenseDate()
        );
    }
}
