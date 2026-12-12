
package com.smartspend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.smartspend.dto.IncomeRequest;
import com.smartspend.dto.IncomeResponse;
import com.smartspend.entity.User;
import com.smartspend.service.IncomeService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/incomes")
public class IncomeController {

    private final IncomeService incomeService;

    public IncomeController(IncomeService incomeService) {
        this.incomeService = incomeService;
    }

    // Add Income
    @PostMapping
    public ResponseEntity<IncomeResponse> addIncome(
            @Valid @RequestBody IncomeRequest request,
            @AuthenticationPrincipal User user) {

        IncomeResponse response =
                incomeService.addIncome(request, user);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Get All Income
    @GetMapping
    public ResponseEntity<List<IncomeResponse>> getAllIncome(
            @AuthenticationPrincipal User user) {

        return ResponseEntity.ok(
                incomeService.getAllIncome(user));
    }

    // Update Income
    @PutMapping("/{id}")
    public ResponseEntity<IncomeResponse> updateIncome(
            @PathVariable Long id,
            @Valid @RequestBody IncomeRequest request,
            @AuthenticationPrincipal User user) {

        return ResponseEntity.ok(
                incomeService.updateIncome(id, request, user));
    }

    // Delete Income
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteIncome(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {

        incomeService.deleteIncome(id, user);

        return ResponseEntity.noContent().build();
    }
}
