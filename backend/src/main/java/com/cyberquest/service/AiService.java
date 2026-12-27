package com.cyberquest.service;

import com.cyberquest.model.User;
import com.cyberquest.model.AiInteraction;
import com.cyberquest.repository.AiInteractionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.HttpEntity;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AiService {

    @Autowired
    private AiInteractionRepository aiInteractionRepository;

    // Friendly display category map matching scenarios.js
    private static final Map<String, String> CATEGORY_NAMES = new HashMap<>();
    static {
        CATEGORY_NAMES.put("PHISHING", "Spot Fake Messages");
        CATEGORY_NAMES.put("UPI", "Safe Money Payments");
        CATEGORY_NAMES.put("SOCIAL", "Avoiding Social Media Traps");
        CATEGORY_NAMES.put("PRIVACY", "Keeping Secrets Safe");
        CATEGORY_NAMES.put("INTERN", "Spotting Fake Jobs");
        CATEGORY_NAMES.put("MALWARE", "Blocking Bad Downloads");
        CATEGORY_NAMES.put("WIFI", "Safe Public Internet");
        CATEGORY_NAMES.put("IDENTITY", "Avoiding Impostors");
        CATEGORY_NAMES.put("AI_SECURITY", "Staying Safe with AI");
        CATEGORY_NAMES.put("ENDPOINT", "Securing Your Devices");
        CATEGORY_NAMES.put("SCADA", "Protecting Public Systems");
        CATEGORY_NAMES.put("CLOUD", "Storing Files Online Safely");
    }

    /**
     * Helper to call Google Gemini API.
     * Returns the text response if successful. Throws exception on failure.
     */
    private String callGemini(String prompt, String userApiKey, boolean jsonMode) {
        try {
            // Resolve key
            String apiKey = userApiKey;
            if (apiKey == null || apiKey.trim().isEmpty()) {
                apiKey = System.getenv("GEMINI_API_KEY");
            }
            if (apiKey == null || apiKey.trim().isEmpty()) {
                apiKey = System.getProperty("gemini.api.key");
            }

            if (apiKey == null || apiKey.trim().isEmpty()) {
                throw new RuntimeException("No Gemini API key is configured.");
            }

            String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + apiKey;

            // Structure request JSON
            Map<String, Object> reqBody = new HashMap<>();
            Map<String, Object> textPart = new HashMap<>();
            textPart.put("text", prompt);

            Map<String, Object> partContainer = new HashMap<>();
            partContainer.put("parts", Collections.singletonList(textPart));

            reqBody.put("contents", Collections.singletonList(partContainer));

            if (jsonMode) {
                Map<String, Object> config = new HashMap<>();
                config.put("responseMimeType", "application/json");
                reqBody.put("generationConfig", config);
            }

            ObjectMapper mapper = new ObjectMapper();
            String jsonRequest = mapper.writeValueAsString(reqBody);

            RestTemplate restTemplate = new RestTemplate();
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            HttpEntity<String> entity = new HttpEntity<>(jsonRequest, headers);
            String responseStr = restTemplate.postForObject(url, entity, String.class);

            Map<String, Object> responseMap = mapper.readValue(responseStr, Map.class);
            List<Map<String, Object>> candidates = (List<Map<String, Object>>) responseMap.get("candidates");
            if (candidates != null && !candidates.isEmpty()) {
                Map<String, Object> content = (Map<String, Object>) candidates.get(0).get("content");
                if (content != null) {
                    List<Map<String, Object>> parts = (List<Map<String, Object>>) content.get("parts");
                    if (parts != null && !parts.isEmpty()) {
                        return (String) parts.get(0).get("text");
                    }
                }
            }
            throw new RuntimeException("Unexpected empty candidate structure from Gemini API");
        } catch (Exception e) {
            throw new RuntimeException("Gemini request failed: " + e.getMessage(), e);
        }
    }

    /**
     * Persists an AI interaction to the database.
     */
    private void logInteraction(String email, String type, String input, String response) {
        try {
            if (email != null && !email.trim().isEmpty()) {
                AiInteraction interaction = new AiInteraction();
                interaction.setEmail(email.toLowerCase().trim());
                interaction.setType(type);
                interaction.setInput(input);
                interaction.setResponse(response);
                interaction.setTimestamp(LocalDateTime.now());
                aiInteractionRepository.save(interaction);
            }
        } catch (Exception e) {
            System.err.println("Could not log AI interaction: " + e.getMessage());
        }
    }

    /**
     * FEATURE 1: AI Scam Message Checker
     */
    public Map<String, Object> checkScamMessage(String message, String email, String userApiKey) {
        if (message == null || message.trim().isEmpty()) {
            Map<String, Object> emptyResult = new HashMap<>();
            emptyResult.put("status", "Safe");
            emptyResult.put("explanation", "The message is empty. Please enter some text to check.");
            emptyResult.put("warningSigns", new ArrayList<String>());
            emptyResult.put("recommendedAction", "Paste a message to analyze.");
            return emptyResult;
        }

        try {
            String prompt = "You are a friendly, cyber safety assistant designed for beginners, students, senior citizens, and rural users.\n" +
                    "Analyze this message to determine if it is a scam, fake job, fake payment verification, or fraud:\n" +
                    "\"" + message + "\"\n\n" +
                    "You must respond with a JSON object containing these exact keys:\n" +
                    "1. \"status\": Must be \"Safe\" or \"Be Careful\" or \"Suspicious\"\n" +
                    "2. \"explanation\": A very simple, jargon-free explanation of what this message asks and why, in friendly terms.\n" +
                    "3. \"warningSigns\": An array of short warning signs (max 4 items), e.g. [\"Urgent language\", \"Unknown links\"].\n" +
                    "4. \"recommendedAction\": A concise action step, e.g. \"Do not reply or click the link.\"\n\n" +
                    "Keep language simple, warm, and easy to understand. Strictly avoid technical cybersecurity jargon.";

            String aiResponse = callGemini(prompt, userApiKey, true);
            ObjectMapper mapper = new ObjectMapper();
            Map<String, Object> result = mapper.readValue(aiResponse, Map.class);
            
            // Log interaction
            logInteraction(email, "SCAM_CHECK", message, aiResponse);
            return result;
        } catch (Exception e) {
            System.err.println("Gemini checkScamMessage failed, falling back to heuristics: " + e.getMessage());
            Map<String, Object> fallback = checkScamMessageFallback(message);
            logInteraction(email, "SCAM_CHECK_FALLBACK", message, fallback.toString());
            return fallback;
        }
    }

    // Overload for backward compatibility
    public Map<String, Object> checkScamMessage(String message) {
        return checkScamMessage(message, null, null);
    }

    private Map<String, Object> checkScamMessageFallback(String message) {
        Map<String, Object> result = new HashMap<>();
        String lower = message.toLowerCase();
        List<String> signs = new ArrayList<>();

        if (lower.contains("http") || lower.contains("https") || lower.contains(".xyz") || 
            lower.contains("bit.ly") || lower.contains("tinyurl") || lower.contains("click here") || 
            lower.contains("claim.com") || lower.contains(".cc/") || lower.contains(".xyz/")) {
            signs.add("Unknown link pointing to an unverified web page");
        }

        if (lower.contains("urgent") || lower.contains("immediately") || lower.contains("within 24 hours") || 
            lower.contains("block") || lower.contains("suspend") || lower.contains("last warning") || 
            lower.contains("disconnect") || lower.contains("action required")) {
            signs.add("Urgent language forcing you to make quick decisions");
        }

        if (lower.contains("won") || lower.contains("lottery") || lower.contains("rs.") || 
            lower.contains("lakh") || lower.contains("crore") || lower.contains("free gift") || 
            lower.contains("cashback") || lower.contains("prize") || lower.contains("winner")) {
            signs.add("Offers free money, prizes, or cash rewards");
        }

        if (lower.contains("otp") || lower.contains("pin") || lower.contains("cvv") || 
            lower.contains("password") || lower.contains("bank account") || lower.contains("aadhaar") || 
            lower.contains("card details")) {
            signs.add("Requests private keys like passwords, PINs, or OTP verification codes");
        }

        if (lower.contains("customer support") || lower.contains("bank manager") || lower.contains("post office") || 
            lower.contains("official update") || lower.contains("@gmail-support") || lower.contains("utility billing")) {
            signs.add("Pretends to represent an official bank or company official");
        }

        String status = "Safe";
        String explanation = "This message looks normal and does not contain immediate security warnings. However, always exercise caution if it asks you to share private information or meet strangers.";
        String action = "Enjoy reading. Remember to never click links if you don't know who sent them.";

        if (signs.size() >= 2) {
            status = "Suspicious";
            explanation = "This message shows multiple high-risk indicators commonly used to steal money or passwords. It creates high pressure or promises easy money to try and trick you.";
            action = "Delete the message immediately. Block the sender, and never click any links or share security codes.";
        } else if (signs.size() == 1) {
            status = "Be Careful";
            explanation = "This message has a warning sign (such as a link or promotional offer). It might not be a direct trap, but you should treat it with caution.";
            action = "Double-check by visiting the official app or website directly. Do not use the phone numbers or links provided in the message.";
        }

        result.put("status", status);
        result.put("explanation", explanation);
        result.put("warningSigns", signs);
        result.put("recommendedAction", action);

        return result;
    }

    /**
     * FEATURE 2: AI Cyber Mentor ("Cyber Buddy")
     */
    public Map<String, String> chatWithBuddy(String message, String email, String userApiKey) {
        if (message == null || message.trim().isEmpty()) {
            Map<String, String> emptyResponse = new HashMap<>();
            emptyResponse.put("response", "Hello! I am your Cyber Buddy. Ask me any safety question!");
            return emptyResponse;
        }

        try {
            String prompt = "You are Cyber Buddy, a friendly, supportive cyber safety wizard helping beginners, students, senior citizens, and rural users learn online safety.\n" +
                    "The user asks: \"" + message + "\"\n\n" +
                    "Requirements:\n" +
                    "- Supportive, encouraging, and friendly tone.\n" +
                    "- Explain safety concepts in simple, easy terms.\n" +
                    "- Strictly avoid technical cybersecurity jargon (e.g. use 'fake web link' instead of 'phishing link', 'bad code' instead of 'malware').\n" +
                    "- Keep your answer short (under 4 sentences) and highly practical.\n" +
                    "- If the question is unsafe or has dangerous suggestions, tell them what clear steps they should take.\n\n" +
                    "Respond with a JSON object containing the key \"response\".";

            String aiResponse = callGemini(prompt, userApiKey, true);
            ObjectMapper mapper = new ObjectMapper();
            Map<String, String> result = mapper.readValue(aiResponse, Map.class);

            // Log interaction
            logInteraction(email, "CHAT", message, aiResponse);
            return result;
        } catch (Exception e) {
            System.err.println("Gemini chatWithBuddy failed, falling back to heuristics: " + e.getMessage());
            Map<String, String> fallback = chatWithBuddyFallback(message);
            logInteraction(email, "CHAT_FALLBACK", message, fallback.toString());
            return fallback;
        }
    }

    // Overload for backward compatibility
    public Map<String, String> chatWithBuddy(String message) {
        return chatWithBuddy(message, null, null);
    }

    private Map<String, String> chatWithBuddyFallback(String message) {
        Map<String, String> response = new HashMap<>();
        String lower = message.toLowerCase();
        String reply = "";

        if (lower.contains("password") || lower.contains("pass code")) {
            reply = "To create a strong password that is easy for you but hard for others to guess, try joining three random everyday words (like 'BlueMangoPaper!'). Add a number and a symbol. Keep it secret and never share it!";
        } else if (lower.contains("suspicious link") || lower.contains("clicked") || lower.contains("click link") || lower.contains("open link")) {
            reply = "Don't panic! If you clicked an unsafe link: \n1. Close the browser page immediately. \n2. If you typed a password, change it right away inside the official app. \n3. Keep an eye on your bank notifications. \n4. Run a security check on your phone.";
        } else if (lower.contains("shopping") || lower.contains("buy online") || lower.contains("order")) {
            reply = "When buying online, follow these simple safety rules: \n1. Stick to official, well-known apps or websites. \n2. If a price seems too good to be true (like a new phone for Rs. 500), it's a trap. \n3. Pay using safe options and never scan a code to receive money.";
        } else if (lower.contains("social media") || lower.contains("facebook") || lower.contains("instagram") || lower.contains("whatsapp")) {
            reply = "Protect your social profile with these habits: \n1. Never share your security codes (OTP) with anyone. \n2. Set your profile to 'Private' so only real friends can see your photos. \n3. Be careful of strangers sending friend requests or warning links.";
        } else if (lower.contains("otp") || lower.contains("pin") || lower.contains("bank account")) {
            reply = "An OTP (One-Time Password) is a secure key to your money and profile. Scammers will try to call you, pretending to be bank officers or delivery agents, to ask for it. Remember: real banks will never call and ask for your OTP. Keep it private!";
        } else if (lower.contains("impostor") || lower.contains("pretend") || lower.contains("fake helper")) {
            reply = "Impostors pretend to be bank agents, technical support, or government officials to steal details. If anyone calls and pressures you to share bank passwords, hang up immediately. Call the official helpline number written on your debit card instead.";
        } else if (lower.contains("hello") || lower.contains("hi") || lower.contains("hey") || lower.contains("greetings")) {
            reply = "Hello! I am your Cyber Buddy. I am here to help you learn safe online habits in a simple way. You can ask me about passwords, fake messages, shopping safely, or what to do if you make a mistake!";
        } else {
            reply = "That is a great question! Online safety is all about checking details before reacting. Always keep your security codes (OTP) secret, look closely at link addresses, and remember that real companies will never threaten you with sudden blockages. Ask me about passwords, links, or shop safety to learn more!";
        }

        response.put("response", reply);
        return response;
    }

    /**
     * FEATURE 4: Personalized Learning Insights & Safety Score (FEATURE 6) & Recommendations (FEATURE 3)
     */
    public Map<String, Object> getPersonalizedInsights(User user, String userApiKey) {
        int totalCorrect = user.getCorrectAnswersCount().values().stream().mapToInt(Integer::intValue).sum();
        int totalWrong = user.getWrongAnswersCount().values().stream().mapToInt(Integer::intValue).sum();
        int completedCount = user.getMissionsCompleted();

        // Calculate accuracy
        double accuracy = 100.0;
        if (totalCorrect + totalWrong > 0) {
            accuracy = ((double) totalCorrect / (totalCorrect + totalWrong)) * 100.0;
        }

        try {
            // Build stats profile
            StringBuilder correctStats = new StringBuilder();
            StringBuilder wrongStats = new StringBuilder();
            for (String cat : CATEGORY_NAMES.keySet()) {
                int c = user.getCorrectAnswersCount().getOrDefault(cat, 0);
                int w = user.getWrongAnswersCount().getOrDefault(cat, 0);
                if (c > 0) correctStats.append(CATEGORY_NAMES.get(cat)).append(": ").append(c).append(", ");
                if (w > 0) wrongStats.append(CATEGORY_NAMES.get(cat)).append(": ").append(w).append(", ");
            }

            String prompt = "You are an expert personalized learning companion. Analyze this user's performance on CyberQuest, a gamified cyber safety learning platform.\n\n" +
                    "User Statistics:\n" +
                    "- Completed Missions: " + completedCount + "\n" +
                    "- Total Correct Answers: " + totalCorrect + "\n" +
                    "- Total Wrong Answers (mistakes): " + totalWrong + "\n" +
                    "- Correct answers per topic: " + (correctStats.length() > 0 ? correctStats.toString() : "None yet") + "\n" +
                    "- Mistakes per topic: " + (wrongStats.length() > 0 ? wrongStats.toString() : "None yet") + "\n\n" +
                    "Based on these statistics, generate a safety evaluation.\n" +
                    "You must respond with a JSON object containing these exact keys:\n" +
                    "1. \"safetyScore\": An integer from 0 to 100. Be fair: reward completed missions and high accuracy, but give a constructive baseline (e.g. 50) if they are new.\n" +
                    "2. \"strengths\": An array of 1-3 categories they do well in (use display names like \"Spot Fake Messages\", \"Safe Money Payments\").\n" +
                    "3. \"areasToPractice\": An array of 1-3 categories they struggle in or haven't finished.\n" +
                    "4. \"personalizedFeedback\": A friendly, encouraging feedback paragraph (max 3 sentences) analyzing their progress and giving them positive motivation.\n" +
                    "5. \"recommendations\": An array of recommended missions. Each recommendation should be a JSON object with:\n" +
                    "   - \"type\": the category key (e.g. \"PHISHING\", \"UPI\", \"SOCIAL\", \"PRIVACY\", \"INTERN\", \"MALWARE\")\n" +
                    "   - \"title\": the category display name\n" +
                    "   - \"reason\": a short friendly reason why they should try it, e.g. \"You made a mistake here, practice will make you safer!\"\n" +
                    "6. \"suggestions\": An array of 2-3 simple tips for improvement.\n\n" +
                    "Ensure the language is extremely simple, non-technical, and motivating.";

            String aiResponse = callGemini(prompt, userApiKey, true);
            ObjectMapper mapper = new ObjectMapper();
            Map<String, Object> result = mapper.readValue(aiResponse, Map.class);

            // Log interaction
            logInteraction(user.getEmail(), "INSIGHTS", user.toString(), aiResponse);
            return result;
        } catch (Exception e) {
            System.err.println("Gemini getPersonalizedInsights failed, falling back to heuristics: " + e.getMessage());
            Map<String, Object> fallback = getPersonalizedInsightsFallback(user);
            logInteraction(user.getEmail(), "INSIGHTS_FALLBACK", user.toString(), fallback.toString());
            return fallback;
        }
    }

    // Overload for backward compatibility
    public Map<String, Object> getPersonalizedInsights(User user) {
        return getPersonalizedInsights(user, null);
    }

    private Map<String, Object> getPersonalizedInsightsFallback(User user) {
        Map<String, Object> result = new HashMap<>();
        
        int totalCorrect = user.getCorrectAnswersCount().values().stream().mapToInt(Integer::intValue).sum();
        int totalWrong = user.getWrongAnswersCount().values().stream().mapToInt(Integer::intValue).sum();
        int completedCount = user.getMissionsCompleted();

        double accuracy = 100.0;
        if (totalCorrect + totalWrong > 0) {
            accuracy = ((double) totalCorrect / (totalCorrect + totalWrong)) * 100.0;
        }

        double score;
        if (totalCorrect + totalWrong > 0) {
            score = 30.0 + (accuracy * 0.5) + (Math.min(completedCount, 12) * 1.6);
        } else {
            score = 50.0;
        }
        int safetyScore = Math.max(0, Math.min(100, (int) Math.round(score)));

        List<String> strengths = new ArrayList<>();
        List<String> practice = new ArrayList<>();

        for (String cat : CATEGORY_NAMES.keySet()) {
            int correct = user.getCorrectAnswersCount().getOrDefault(cat, 0);
            int wrong = user.getWrongAnswersCount().getOrDefault(cat, 0);

            if (correct + wrong > 0) {
                double catAcc = ((double) correct / (correct + wrong)) * 100.0;
                if (catAcc >= 80.0) {
                    strengths.add(CATEGORY_NAMES.get(cat));
                } else if (catAcc < 70.0 || wrong > 0) {
                    practice.add(CATEGORY_NAMES.get(cat));
                }
            }
        }

        if (strengths.isEmpty() && totalCorrect > 0) {
            strengths.add("General Cyber Safety Principles");
        }
        if (strengths.isEmpty()) {
            strengths.add("Taking the first step to learn");
        }
        if (practice.isEmpty()) {
            List<String> uncompleted = CATEGORY_NAMES.keySet().stream()
                    .filter(cat -> !user.getCompletedMissionsList().contains(cat))
                    .collect(Collectors.toList());
            if (!uncompleted.isEmpty()) {
                practice.add(CATEGORY_NAMES.get(uncompleted.get(0)));
            } else {
                practice.add("Daily Threat Scanner Challenges");
            }
        }

        List<Map<String, String>> recommendations = new ArrayList<>();
        int count = 0;
        for (String cat : CATEGORY_NAMES.keySet()) {
            int wrong = user.getWrongAnswersCount().getOrDefault(cat, 0);
            if (wrong > 0 && !user.getCompletedMissionsList().contains(cat)) {
                Map<String, String> rec = new HashMap<>();
                rec.put("type", cat);
                rec.put("title", CATEGORY_NAMES.get(cat));
                rec.put("reason", "You struggled with some questions in this category. Practice makes perfect!");
                recommendations.add(rec);
                count++;
                if (count >= 2) break;
            }
        }

        if (count < 2) {
            for (String cat : CATEGORY_NAMES.keySet()) {
                if (!user.getCompletedMissionsList().contains(cat)) {
                    boolean exists = recommendations.stream().anyMatch(r -> r.get("type").equals(cat));
                    if (!exists) {
                        Map<String, String> rec = new HashMap<>();
                        rec.put("type", cat);
                        rec.put("title", CATEGORY_NAMES.get(cat));
                        rec.put("reason", "This safety module is available to build your safety habits.");
                        recommendations.add(rec);
                        count++;
                        if (count >= 2) break;
                    }
                }
            }
        }

        String feedback = "";
        if (totalCorrect == 0) {
            feedback = "Welcome to your insights! Start playing your first safety mission to see your personalized safety trends here.";
        } else if (accuracy >= 90.0) {
            feedback = "Fantastic work, Cyber Hero! You are showing sharp instincts in identifying safety hazards. Keep this high level of attention active.";
        } else if (accuracy >= 70.0) {
            feedback = "You are doing great! You understand core warning signs. With a bit of review on your recommendations, you'll reach top security rank.";
        } else {
            feedback = "Keep learning! Cyber safety takes a little practice. Take your time to review explanation terminals when answering questions.";
        }

        List<String> suggestions = new ArrayList<>();
        if (totalWrong > 0) {
            suggestions.add("Take a moment to read the 'Why this matters' box on incorrect quiz answers.");
        }
        suggestions.add("Try using the 'Check a Message' tool for unexpected SMS or WhatsApp alerts.");
        suggestions.add("Keep your daily learning streak alive to build safety habits over time.");

        result.put("safetyScore", safetyScore);
        result.put("strengths", strengths);
        result.put("areasToPractice", practice);
        result.put("recommendations", recommendations);
        result.put("personalizedFeedback", feedback);
        result.put("suggestions", suggestions);

        return result;
    }

    /**
     * FEATURE 5: Scenario Explanation Engine
     */
    public Map<String, String> explainScenario(String title, String desc, String selectedOption, boolean isCorrect, String category, String defaultReason, String defaultLesson, String email, String userApiKey) {
        try {
            String prompt = "You are a friendly AI safety companion. A beginner student just answered a quiz question on our cyber awareness platform.\n\n" +
                    "Scenario Title: " + title + "\n" +
                    "Scenario Description: " + desc + "\n" +
                    "Selected Option Text: " + selectedOption + "\n" +
                    "Is Choice Correct: " + isCorrect + "\n" +
                    "Category Topic: " + category + "\n\n" +
                    "You must explain why this choice is " + (isCorrect ? "correct and safe" : "incorrect and potentially dangerous") + ".\n" +
                    "Respond with a JSON object containing these exact keys:\n" +
                    "1. \"explanation\": A very simple, non-technical, friendly explanation of why this answer is " + (isCorrect ? "safe" : "unsafe") + ".\n" +
                    "2. \"lesson\": A short, memorable digital safety rule (max 1 sentence) for their daily life.\n\n" +
                    "Ensure the explanation is short (2-3 sentences), warm, jargon-free, and accessible to senior citizens, students, and first-time internet users.";

            String aiResponse = callGemini(prompt, userApiKey, true);
            ObjectMapper mapper = new ObjectMapper();
            Map<String, String> result = mapper.readValue(aiResponse, Map.class);

            // Log interaction
            logInteraction(email, "EXPLANATION", title + " | Option: " + selectedOption, aiResponse);
            return result;
        } catch (Exception e) {
            System.err.println("Gemini explainScenario failed, falling back to static content: " + e.getMessage());
            Map<String, String> fallback = new HashMap<>();
            fallback.put("explanation", defaultReason);
            fallback.put("lesson", defaultLesson);
            logInteraction(email, "EXPLANATION_FALLBACK", title, fallback.toString());
            return fallback;
        }
    }
}
