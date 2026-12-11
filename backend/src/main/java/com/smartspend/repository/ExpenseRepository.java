
package com.smartspend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.smartspend.entity.Expense;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    List<Expense> findAllByUser_Id(Long userId);

    Optional<Expense> findByIdAndUser_Id(Long expenseId, Long userId);
}
