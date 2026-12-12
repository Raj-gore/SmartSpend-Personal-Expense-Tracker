package com.smartspend.service;

import java.math.BigDecimal;
import java.time.LocalDate;

import org.springframework.stereotype.Service;

import com.smartspend.dto.DashboardResponse;
import com.smartspend.entity.User;
import com.smartspend.repository.ExpenseRepository;
import com.smartspend.repository.IncomeRepository;

import java.time.Month;
import java.time.YearMonth;
import java.time.format.TextStyle;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;


import com.smartspend.dto.MonthlyReportResponse;
@Service
public class DashboardService {

    private final ExpenseRepository expenseRepository;
    private final IncomeRepository incomeRepository;

    public DashboardService(
            ExpenseRepository expenseRepository,
            IncomeRepository incomeRepository) {
        this.expenseRepository = expenseRepository;
        this.incomeRepository = incomeRepository;
    }

    public DashboardResponse getDashboardSummary(User user) {

        Long userId = user.getId();

        BigDecimal totalIncome =
                incomeRepository.getTotalIncomeByUserId(userId);

        BigDecimal totalExpenses =
                expenseRepository.getTotalExpensesByUserId(userId);

        LocalDate startDate = LocalDate.now().withDayOfMonth(1);
        LocalDate endDate = startDate.plusMonths(1);

        BigDecimal monthlyIncome =
                incomeRepository.getMonthlyIncome(userId, startDate, endDate);

        BigDecimal monthlyExpenses =
                expenseRepository.getMonthlyExpenses(userId, startDate, endDate);

        BigDecimal balance = totalIncome.subtract(totalExpenses);

        return new DashboardResponse(
                totalIncome,
                totalExpenses,
                balance,
                monthlyIncome,
                monthlyExpenses
        );
    }
    public List<MonthlyReportResponse> getMonthlyReport(User user, int year) {

        List<MonthlyReportResponse> report = new ArrayList<>();

        Long userId = user.getId();

        for (int month = 1; month <= 12; month++) {

            YearMonth yearMonth = YearMonth.of(year, month);

            LocalDate startDate = yearMonth.atDay(1);
            LocalDate endDate = yearMonth.plusMonths(1).atDay(1);

            BigDecimal monthlyIncome =
                    incomeRepository.getMonthlyIncome(
                            userId, startDate, endDate);

            BigDecimal monthlyExpenses =
                    expenseRepository.getMonthlyExpenses(
                            userId, startDate, endDate);

            String monthName = Month.of(month)
                    .getDisplayName(TextStyle.FULL, Locale.ENGLISH);

            report.add(new MonthlyReportResponse(
                    monthName,
                    monthlyIncome,
                    monthlyExpenses
            ));
        }

        return report;
    }
}