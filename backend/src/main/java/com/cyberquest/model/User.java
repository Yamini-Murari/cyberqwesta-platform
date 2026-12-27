package com.cyberquest.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String username;

    @Column(nullable = false)
    private String password;

    private int score = 0;

    private int missionsCompleted = 0;

    @ElementCollection
    private List<String> completedMissionsList = new ArrayList<>();

    // For simplicity in this demo, we can store partial progress as a comma-separated string or a simple map
    @ElementCollection
    private Map<String, String> partialProgress = new HashMap<>();

    @ElementCollection
    private Map<String, String> settings = new HashMap<>();

    @ElementCollection
    private Map<String, Integer> correctAnswersCount = new HashMap<>();

    @ElementCollection
    private Map<String, Integer> wrongAnswersCount = new HashMap<>();
}

