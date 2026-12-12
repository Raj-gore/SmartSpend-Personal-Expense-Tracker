package com.smartspend.dto;

import java.math.BigDecimal;

public class DashboardResponse {
	private BigDecimal totalIncome;
	private BigDecimal totalExpenses;
	private BigDecimal balance;
	private BigDecimal monthlyIncome;
	private BigDecimal monthlyExpenses;
	
	public DashboardResponse(
	        BigDecimal totalIncome,
	        BigDecimal totalExpenses,
	        BigDecimal balance,
	        BigDecimal monthlyIncome,
	        BigDecimal monthlyExpenses) {

	    this.totalIncome = totalIncome;
	    this.totalExpenses = totalExpenses;
	    this.balance = balance;
	    this.monthlyIncome = monthlyIncome;
	    this.monthlyExpenses = monthlyExpenses;
	}
	public BigDecimal getTotalIncome() {
	    return totalIncome;
	}

	public BigDecimal getTotalExpenses() {
	    return totalExpenses;
	}

	public BigDecimal getBalance() {
	    return balance;
	}

	public BigDecimal getMonthlyIncome() {
	    return monthlyIncome;
	}

	public BigDecimal getMonthlyExpenses() {
	    return monthlyExpenses;
	}
}
