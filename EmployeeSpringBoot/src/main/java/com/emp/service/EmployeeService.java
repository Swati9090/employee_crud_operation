package com.emp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.emp.entity.Employee;
import com.emp.repository.EmployeeRepository;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository repo;

    public String welcome() {
        return "Welcome to Homepage";
    }

    public List<Employee> getAllEmployees() {
        return repo.findAll();
    }

    public String addEmployee(Employee emp) {
    	repo.save(emp);
        return "Employee Added";
    }

    public String deleteEmployee(Long id) {
        repo.deleteById(id);
        return "Employee Deleted";
    }

    public String updateEmployee(Long id, Employee emp) {
        emp.setId(id);
        repo.save(emp);
        return "Employee Updated";
    }
}