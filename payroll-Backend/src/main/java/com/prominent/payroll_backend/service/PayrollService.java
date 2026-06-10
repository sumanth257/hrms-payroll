package com.prominent.payroll_backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.prominent.payroll_backend.entity.Payroll;
import com.prominent.payroll_backend.repository.PayrollRepository;

@Service
public class PayrollService {

    @Autowired
    private PayrollRepository payrollRepository;

    public Payroll savePayroll(Payroll payroll) {

        // Fixed Company Salary Structure

        double grossSalary = 33333.00;

        double pf = 3600.00;
        double tax = 200.00;
        double insurance = 600.00;
        double gratuity = 770.00;

        // Leave Calculation

        int totalDays = payroll.getTotalDays();
        int leaveDays = payroll.getLeaveDays();

        double perDaySalary = grossSalary / totalDays;

        double leaveDeduction =
                perDaySalary * leaveDays;

        double totalDeduction =
                pf +
                tax +
                insurance +
                gratuity +
                leaveDeduction;

        double netSalary =
                grossSalary - totalDeduction;

        payroll.setGrossSalary(grossSalary);

        payroll.setPf(pf);
        payroll.setTax(tax);
        payroll.setInsurance(insurance);
        payroll.setGratuity(gratuity);

        payroll.setLeaveDeduction(leaveDeduction);
        payroll.setTotalDeduction(totalDeduction);

        payroll.setNetSalary(netSalary);

        return payrollRepository.save(payroll);
    }

    public List<Payroll> getAllPayrolls() {
        return payrollRepository.findAll();
    }
}