package com.cyberquest.controller;

import com.cyberquest.model.User;
import com.cyberquest.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody Map<String, String> payload) {
        try {
            User user = userService.signup(
                payload.get("email"),
                payload.get("username"),
                payload.get("password")
            );
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> payload) {
        try {
            User user = userService.login(
                payload.get("email"),
                payload.get("password")
            );
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.status(401).body(e.getMessage());
        }
    }

    @PostMapping("/recover")
    public ResponseEntity<?> recover(@RequestBody Map<String, String> payload) {
        return userService.getUserByEmail(payload.get("email"))
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> payload) {
        try {
            User user = userService.getUserByEmail(payload.get("email"))
                .orElseThrow(() -> new RuntimeException("User not found"));
            user.setPassword(payload.get("password"));
            userService.saveUser(user);
            return ResponseEntity.ok("Password updated successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/update-profile")
    public ResponseEntity<?> updateProfile(@RequestBody Map<String, String> payload) {
        try {
            User user = userService.getUserByEmail(payload.get("email"))
                .orElseThrow(() -> new RuntimeException("User not found"));
            if (payload.containsKey("username") && !payload.get("username").isBlank()) {
                user.setUsername(payload.get("username"));
            }
            if (payload.containsKey("password") && !payload.get("password").isBlank()) {
                user.setPassword(payload.get("password"));
            }
            userService.saveUser(user);
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
