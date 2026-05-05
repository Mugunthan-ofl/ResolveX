package com.resolvex.server.config;

import com.resolvex.server.model.User;
import com.resolvex.server.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            userRepository.saveAll(List.of(
                new User("admin001", "Super Admin", "superadmin@gmail.com", "admin123", "Admin", "General"),
                new User("admin_cse", "CSE Admin", "cseadmin@gmail.com", "admin123", "Admin", "CSE"),
                new User("admin_it", "IT Admin", "itadmin@gmail.com", "admin123", "Admin", "IT"),
                new User("admin_ece", "ECE Admin", "eceadmin@gmail.com", "admin123", "Admin", "ECE"),
                new User("admin_cce", "CCE Admin", "cceadmin@gmail.com", "admin123", "Admin", "CCE"),
                new User("admin_eee", "EEE Admin", "eeeadmin@gmail.com", "admin123", "Admin", "EEE"),
                new User("admin_mgmt", "Management Admin", "managementadmin@gmail.com", "admin123", "Admin", "Management"),
                new User("admin_adm", "Admin Dept Admin", "adminadmin@gmail.com", "admin123", "Admin", "Admin"),
                new User("staff001", "Staff User", "staffresolvex@gmail.com", "staff123", "Staff", "CSE"),
                new User("student001", "Student User", "studentresolvex@gmail.com", "student123", "Student", "CSE"),
                new User("parent001", "Parent User", "parentresolvex@gmail.com", "parent123", "Parent", "General")
            ));
            System.out.println("✅ Default users seeded into PostgreSQL.");
        }
    }
}
