package com.cyberquest.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "ai_interactions")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AiInteraction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String email;

    private String type; // SCAM_CHECK, CHAT, INSIGHTS, EXPLANATION

    @Lob
    @Column(length = 4000)
    private String input;

    @Lob
    @Column(length = 4000)
    private String response;

    private LocalDateTime timestamp = LocalDateTime.now();
}
