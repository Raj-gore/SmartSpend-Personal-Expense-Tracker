
package com.smartspend.controller;

import java.util.List;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.smartspend.dto.MonthlyReportResponse;
import com.smartspend.entity.User;
import com.smartspend.service.DashboardService;

@RestController
@RequestMapping("/api/dashboard")
public class MonthlyReportController {

    private final DashboardService dashboardService;

    public MonthlyReportController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/monthly")
    public List<MonthlyReportResponse> getMonthlyReport(
            @AuthenticationPrincipal User user,
            @RequestParam int year) {

        return dashboardService.getMonthlyReport(user, year);
    }
}
