package com.emp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.emp.entity.Employee;
import com.emp.service.EmployeeService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class EmployeeController {

    @Autowired
    private EmployeeService empService;

    @GetMapping("/welcome")
    public String welcome() {
        return empService.welcome();
    }
    @GetMapping("/allemployees")
    public List<Employee> getAllEmployees() {
        return empService.getAllEmployees();
    }

    @PostMapping("/save")
    public String addEmployee(@RequestBody Employee emp) {
        return empService.addEmployee(emp);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteEmployee(@PathVariable int id) {
        return empService.deleteEmployee((long) id);
    }

    @PutMapping("/update/{id}")
    public String updateEmployee(@PathVariable int id,
                                 @RequestBody Employee emp) {
        return empService.updateEmployee((long) id, emp);
    }
}
