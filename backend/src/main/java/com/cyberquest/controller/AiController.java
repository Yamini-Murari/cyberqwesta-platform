package com.cyberquest.controller;

import com.cyberquest.model.User;
import com.cyberquest.service.AiService;
import com.cyberquest.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/ai")
public class AiController {

    @Autowired
    private AiService aiService;

    @Autowired
    private UserService userService;

    private String getUserApiKey(String email) {
        if (email != null && !email.trim().isEmpty()) {
            Optional<User> userOpt = userService.getUserByEmail(email);
            if (userOpt.isPresent()) {
                return userOpt.get().getSettings().get("geminiApiKey");
            }
        }
        return null;
    }

    @PostMapping("/check-message")
    public ResponseEntity<?> checkMessage(@RequestBody Map<String, String> payload) {
        try {
            String text = payload.get("message");
            String email = payload.get("email");
            String apiKey = getUserApiKey(email);
            Map<String, Object> result = aiService.checkScamMessage(text, email, apiKey);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/chat")
    public ResponseEntity<?> chat(@RequestBody Map<String, String> payload) {
        try {
            String userMsg = payload.get("message");
            String email = payload.get("email");
            String apiKey = getUserApiKey(email);
            Map<String, String> reply = aiService.chatWithBuddy(userMsg, email, apiKey);
            return ResponseEntity.ok(reply);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/insights/{email}")
    public ResponseEntity<?> getInsights(@PathVariable String email) {
        try {
            User user = userService.getUserByEmail(email)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            String apiKey = getUserApiKey(email);
            Map<String, Object> insights = aiService.getPersonalizedInsights(user, apiKey);
            return ResponseEntity.ok(insights);
        } catch (Exception e) {
            Map<String, String> errMap = new HashMap<>();
            errMap.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(errMap);
        }
    }

    @PostMapping("/explain-scenario")
    public ResponseEntity<?> explainScenario(@RequestBody Map<String, Object> payload) {
        try {
            String title = (String) payload.get("title");
            String desc = (String) payload.get("desc");
            String selectedOption = (String) payload.get("selectedOption");
            boolean isCorrect = (boolean) payload.get("isCorrect");
            String category = (String) payload.get("category");
            String defaultReason = (String) payload.get("defaultReason");
            String defaultLesson = (String) payload.get("defaultLesson");
            String email = (String) payload.get("email");

            String apiKey = getUserApiKey(email);
            Map<String, String> result = aiService.explainScenario(
                    title, desc, selectedOption, isCorrect, category, defaultReason, defaultLesson, email, apiKey
            );
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
