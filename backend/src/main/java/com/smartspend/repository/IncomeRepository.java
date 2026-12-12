
package com.smartspend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.smartspend.entity.Income;

public interface IncomeRepository extends JpaRepository<Income, Long> {

    List<Income> findAllByUser_Id(Long userId);

    Optional<Income> findByIdAndUser_Id(Long incomeId, Long userId);
}
