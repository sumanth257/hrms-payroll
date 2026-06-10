package com.prominent.payroll_backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.prominent.payroll_backend.entity.Payroll;
import com.prominent.payroll_backend.service.PayrollService;

@RestController
@RequestMapping("/api/payroll")
@CrossOrigin(origins = "*")
public class PayrollController {

    @Autowired
    private PayrollService service;

    @PostMapping
    public Payroll generatePayroll(
            @RequestBody Payroll payroll) {

        return service.savePayroll(payroll);
    }
    @GetMapping
public List<Payroll> getAllPayrolls() {
    return service.getAllPayrolls();
}
}