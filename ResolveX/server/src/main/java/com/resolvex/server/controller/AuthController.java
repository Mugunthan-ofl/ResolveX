package com.resolvex.server.controller;

import com.resolvex.server.dto.LoginRequest;
import com.resolvex.server.dto.LoginResponse;
import com.resolvex.server.model.User;
import com.resolvex.server.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        if (userRepository.findByEmailAndRole(user.getEmail(), user.getRole()).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body("User with this email and role already exists");
        }
        user.setId(String.valueOf(System.currentTimeMillis()));
        if (user.getDepartment() == null) user.setDepartment("General");
        User saved = userRepository.save(user);

        return ResponseEntity.status(HttpStatus.CREATED).body(buildResponse(saved));
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginRequest request) {
        String email = request.getEmail();
        String password = request.getPassword();
        String role = request.getRole();

        User user = userRepository.findByEmailAndRole(email, role).orElseGet(() -> {
            User newUser = new User();
            newUser.setId(String.valueOf(System.currentTimeMillis()));
            newUser.setName(email.split("@")[0]);
            newUser.setEmail(email);
            newUser.setPassword(password);
            newUser.setRole(role);
            newUser.setDepartment("Student".equalsIgnoreCase(role) ? "CSE" : "General");
            return userRepository.save(newUser);
        });

        if (!user.getPassword().equals(password)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }

        return ResponseEntity.ok(buildResponse(user));
    }

    private LoginResponse buildResponse(User user) {
        LoginResponse response = new LoginResponse();
        response.setId(user.getId());
        response.set_id(user.getId());
        response.setName(user.getName());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());
        response.setDepartment(user.getDepartment());
        response.setToken(user.getId());
        return response;
    }
}
