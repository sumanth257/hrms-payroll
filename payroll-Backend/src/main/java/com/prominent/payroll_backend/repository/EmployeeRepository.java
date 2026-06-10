package com.prominent.payroll_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.prominent.payroll_backend.entity.Employee;

public interface EmployeeRepository
        extends JpaRepository<Employee, Long> {

}