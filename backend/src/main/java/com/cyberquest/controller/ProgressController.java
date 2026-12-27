package com.cyberquest.controller;

import com.cyberquest.model.User;
import com.cyberquest.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/progress")
public class ProgressController {

    @Autowired
    private UserService userService;

    @PostMapping("/update")
    public ResponseEntity<?> updateProgress(@RequestBody Map<String, Object> payload) {
        try {
            User user = userService.updateProgress(
                (String) payload.get("email"),
                (String) payload.get("missionType"),
                (Integer) payload.get("scoreIncrease"),
                (Boolean) payload.get("isCompleted")
            );
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/report-mistake")
    public ResponseEntity<?> reportMistake(@RequestBody Map<String, Object> payload) {
        try {
            User user = userService.reportMistake(
                (String) payload.get("email"),
                (String) payload.get("missionType")
            );
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/partial")
    public ResponseEntity<?> savePartialProgress(@RequestBody Map<String, Object> payload) {
        try {
            String email = (String) payload.get("email");
            Map<String, String> partial = (Map<String, String>) payload.get("partialProgress");
            
            User user = userService.getUserByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            user.getPartialProgress().putAll(partial);
            userService.saveUser(user);
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/settings")
    public ResponseEntity<?> saveSettings(@RequestBody Map<String, Object> payload) {
        try {
            String email = (String) payload.get("email");
            Map<String, String> settings = (Map<String, String>) payload.get("settings");
            
            User user = userService.getUserByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            user.getSettings().putAll(settings);
            userService.saveUser(user);
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/{email}")
    public ResponseEntity<?> getProgress(@PathVariable String email) {
        return userService.getUserByEmail(email)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    // --- Leaderboard ---
    @GetMapping("/leaderboard")
    public ResponseEntity<List<User>> getLeaderboard() {
        return ResponseEntity.ok(userService.getLeaderboard());
    }
}
