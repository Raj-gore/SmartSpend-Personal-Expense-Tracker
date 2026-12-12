
package com.smartspend.repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.smartspend.entity.Income;

public interface IncomeRepository extends JpaRepository<Income, Long> {

    List<Income> findAllByUser_Id(Long userId);

    Optional<Income> findByIdAndUser_Id(Long incomeId, Long userId);

    // Calculate total income of a user
    @Query("SELECT COALESCE(SUM(i.amount), 0) FROM Income i WHERE i.user.id = :userId")
    BigDecimal getTotalIncomeByUserId(@Param("userId") Long userId);

    // Calculate income within a date range
    @Query("""
            SELECT COALESCE(SUM(i.amount), 0)
            FROM Income i
            WHERE i.user.id = :userId
            AND i.incomeDate >= :startDate
            AND i.incomeDate < :endDate
            """)
    BigDecimal getMonthlyIncome(
            @Param("userId") Long userId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );
}
