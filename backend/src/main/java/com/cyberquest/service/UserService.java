package com.cyberquest.service;

import com.cyberquest.model.User;
import com.cyberquest.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public User signup(String email, String username, String password) {
        if (userRepository.findByEmail(email).isPresent()) {
            throw new RuntimeException("AGENT ALREADY REGISTERED");
        }
        User user = new User();
        user.setEmail(email.toLowerCase().trim());
        user.setUsername(username);
        user.setPassword(password);
        return userRepository.save(user);
    }

    public User login(String email, String password) {
        Optional<User> userOpt = userRepository.findByEmail(email.toLowerCase().trim());
        if (userOpt.isPresent() && userOpt.get().getPassword().equals(password)) {
            return userOpt.get();
        }
        throw new RuntimeException("ACCESS DENIED: Invalid credentials.");
    }

    public User updateProgress(String email, String missionType, int scoreIncrease, boolean isCompleted) {
        User user = userRepository.findByEmail(email.toLowerCase().trim())
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setScore(user.getScore() + scoreIncrease);

        // Record correct answer counts if missionType is provided
        if (missionType != null && scoreIncrease > 0) {
            user.getCorrectAnswersCount().merge(missionType, 1, Integer::sum);
        }

        if (isCompleted) {
            user.setMissionsCompleted(user.getMissionsCompleted() + 1);
            if (!user.getCompletedMissionsList().contains(missionType)) {
                user.getCompletedMissionsList().add(missionType);
            }
        }
        return userRepository.save(user);
    }

    public User reportMistake(String email, String missionType) {
        User user = userRepository.findByEmail(email.toLowerCase().trim())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (missionType != null) {
            user.getWrongAnswersCount().merge(missionType, 1, Integer::sum);
        }
        return userRepository.save(user);
    }

    public User saveUser(User user) {
        return userRepository.save(user);
    }

    public Optional<User> getUserByEmail(String email) {
        return userRepository.findByEmail(email.toLowerCase().trim());
    }

    // --- Leaderboard ---
    public List<User> getLeaderboard() {
        return userRepository.findAll(Sort.by(Sort.Direction.DESC, "score"));
    }
}

