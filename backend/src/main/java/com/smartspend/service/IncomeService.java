
package com.smartspend.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.smartspend.dto.IncomeRequest;
import com.smartspend.dto.IncomeResponse;
import com.smartspend.entity.Income;
import com.smartspend.entity.User;
import com.smartspend.repository.IncomeRepository;

@Service
public class IncomeService {

    private final IncomeRepository incomeRepository;

    public IncomeService(IncomeRepository incomeRepository) {
        this.incomeRepository = incomeRepository;
    }

    // Add Income
    public IncomeResponse addIncome(IncomeRequest request, User user) {

        Income income = new Income();

        income.setAmount(request.getAmount());
        income.setDescription(request.getDescription());
        income.setCategory(request.getCategory());
        income.setIncomeDate(request.getIncomeDate());
        income.setUser(user);

        Income savedIncome = incomeRepository.save(income);

        return convertToResponse(savedIncome);
    }

    // Get All Income
    public List<IncomeResponse> getAllIncome(User user) {

        List<Income> incomes =
                incomeRepository.findAllByUser_Id(user.getId());

        return incomes.stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Update Income
    public IncomeResponse updateIncome(
            Long incomeId, IncomeRequest request, User user) {

        Income income = incomeRepository
                .findByIdAndUser_Id(incomeId, user.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Income not found"));

        income.setAmount(request.getAmount());
        income.setDescription(request.getDescription());
        income.setCategory(request.getCategory());
        income.setIncomeDate(request.getIncomeDate());

        Income updatedIncome = incomeRepository.save(income);

        return convertToResponse(updatedIncome);
    }

    // Delete Income
    public void deleteIncome(Long incomeId, User user) {

        Income income = incomeRepository
                .findByIdAndUser_Id(incomeId, user.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Income not found"));

        incomeRepository.delete(income);
    }

    // Convert Entity to Response DTO
    private IncomeResponse convertToResponse(Income income) {

        return new IncomeResponse(
                income.getId(),
                income.getAmount(),
                income.getDescription(),
                income.getCategory(),
                income.getIncomeDate()
        );
    }
}
