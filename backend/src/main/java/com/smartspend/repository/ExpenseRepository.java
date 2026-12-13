
package com.smartspend.repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.smartspend.entity.Expense;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    List<Expense> findAllByUser_Id(Long userId);

    Optional<Expense> findByIdAndUser_Id(Long expenseId, Long userId);

    // Calculate total expenses of a user
    @Query("""
            SELECT COALESCE(SUM(e.amount), 0)
            FROM Expense e
            WHERE e.user.id = :userId
            """)
    BigDecimal getTotalExpensesByUserId(
            @Param("userId") Long userId
    );

    // Calculate expenses within a date range
    @Query("""
            SELECT COALESCE(SUM(e.amount), 0)
            FROM Expense e
            WHERE e.user.id = :userId
            AND e.expenseDate >= :startDate
            AND e.expenseDate < :endDate
            """)
    BigDecimal getMonthlyExpenses(
            @Param("userId") Long userId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );

    // Calculate total expenses grouped by category
    @Query("""
            SELECT e.category, SUM(e.amount)
            FROM Expense e
            WHERE e.user.id = :userId
            GROUP BY e.category
            """)
    List<Object[]> getExpenseTotalsByCategory(
            @Param("userId") Long userId
    );

    // Calculate daily expenses within a date range
    @Query("""
            SELECT e.expenseDate, SUM(e.amount)
            FROM Expense e
            WHERE e.user.id = :userId
            AND e.expenseDate >= :startDate
            AND e.expenseDate < :endDate
            GROUP BY e.expenseDate
            ORDER BY e.expenseDate ASC
            """)
    List<Object[]> getDailyExpenseTotals(
            @Param("userId") Long userId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );
}
