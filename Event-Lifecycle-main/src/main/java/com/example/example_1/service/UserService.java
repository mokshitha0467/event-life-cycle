package com.example.example_1.service;

import com.example.example_1.Model.User;
import com.example.example_1.Repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Signup
    public User signup(User user) {
        Optional<User> existing = userRepository.findByEmail(user.getEmail());
        if (existing.isPresent()) {
            throw new RuntimeException("User already exists");
        }
        return userRepository.save(user);
    }

    // Login
    public User login(String email, String password, String role) {
        return userRepository.findByEmailAndPasswordAndRole(email, password, role)
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));
    }
}
