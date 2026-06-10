package com.prominent.payroll_backend.repository;

import com.prominent.payroll_backend.entity.Payroll;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PayrollRepository extends JpaRepository<Payroll, Long> {
}