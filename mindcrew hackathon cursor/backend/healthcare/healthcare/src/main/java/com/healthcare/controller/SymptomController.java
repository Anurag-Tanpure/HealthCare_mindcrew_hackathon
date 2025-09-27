package com.healthcare.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // allow frontend calls
public class SymptomController {

    // In-memory session storage
    private Map<String, List<String>> userSymptoms = new HashMap<>();

    // Hardcoded dataset for multiple diseases
    private List<Map<String, Object>> diseaseDataset = List.of(
            Map.of(
                    "disease", "Flu",
                    "symptoms", List.of("Fever", "Cough", "Body Ache"),
                    "risk", "Moderate",
                    "suggestion", "Rest, hydrate, and see a doctor if symptoms persist."
            ),
            Map.of(
                    "disease", "Migraine",
                    "symptoms", List.of("Pain", "Headache", "Nausea"),
                    "risk", "Low",
                    "suggestion", "Take painkillers, rest in a dark room, consult doctor if severe."
            ),
            Map.of(
                    "disease", "Heart Issue",
                    "symptoms", List.of("Pain", "Chest", "Shortness of Breath"),
                    "risk", "High",
                    "suggestion", "Seek immediate medical attention at the hospital."
            ),
            Map.of(
                    "disease", "Common Cold",
                    "symptoms", List.of("Fever", "Sneezing", "Cough"),
                    "risk", "Low",
                    "suggestion", "Drink warm fluids, rest, use steam inhalation."
            )
    );

    // API 1: Fetch first symptom question
    @GetMapping("/firstSymptom")
    public Map<String, String> getFirstSymptom() {
        return Map.of("question", "What are you suffering from? (Fever, Pain, Other)");
    }

    // API 2: Submit first symptom and get second question
    @PostMapping("/secondSymptom")
    public Map<String, String> getSecondSymptom(@RequestBody Map<String, Object> payload) {
        String sessionId = (String) payload.get("sessionId");
        String answer = (String) payload.get("answer");

        userSymptoms.putIfAbsent(sessionId, new ArrayList<>());
        userSymptoms.get(sessionId).add(answer);

        Map<String, String> response = new HashMap<>();
        if(answer.equalsIgnoreCase("Fever")) {
            response.put("question", "Do you also have cough? (Yes/No)");
        } else if(answer.equalsIgnoreCase("Pain")) {
            response.put("question", "Where is the pain? (Head, Chest, Other)");
        } else {
            response.put("question", "Please specify other symptoms");
        }
        return response;
    }

    // API 3: Submit second symptom and get third question
    @PostMapping("/thirdSymptom")
    public Map<String, String> getThirdSymptom(@RequestBody Map<String, Object> payload) {
        String sessionId = (String) payload.get("sessionId");
        String answer = (String) payload.get("answer");

        userSymptoms.get(sessionId).add(answer);

        return Map.of("question", "How long have you been experiencing these symptoms?");
    }

    // Helper method: match user symptoms to disease
    private Map<String, Object> getBestMatch(List<String> userSymptomsList) {
        Map<String, Object> bestMatch = Map.of(
                "disease", "Unknown",
                "risk", "Low",
                "suggestion", "Consult a doctor for proper diagnosis."
        );
        int maxMatch = 0;

        for(Map<String, Object> disease : diseaseDataset){
            List<String> diseaseSymptoms = (List<String>) disease.get("symptoms");
            int matchCount = 0;

            for(String userSym : userSymptomsList){
                for(String sym : diseaseSymptoms){
                    if(userSym.equalsIgnoreCase(sym) || sym.toLowerCase().contains(userSym.toLowerCase())){
                        matchCount++;
                        break;
                    }
                }
            }

            if(matchCount > maxMatch){
                maxMatch = matchCount;
                bestMatch = new HashMap<>();
                bestMatch.put("disease", disease.get("disease"));
                bestMatch.put("risk", disease.get("risk"));
                bestMatch.put("suggestion", disease.get("suggestion"));
            }
        }

        return bestMatch;
    }

    // API 4: Submit third symptom and get final suggestion
    @PostMapping("/finalSuggestion")
    public Map<String, Object> getFinalSuggestion(@RequestBody Map<String, Object> payload) {
        String sessionId = (String) payload.get("sessionId");
        String answer = (String) payload.get("answer");

        userSymptoms.putIfAbsent(sessionId, new ArrayList<>());
        userSymptoms.get(sessionId).add(answer);

        List<String> symptoms = userSymptoms.get(sessionId);
        Map<String, Object> bestMatch = getBestMatch(symptoms);

        // Include all logged symptoms
        bestMatch.put("symptoms", symptoms);

        // Clear session
        userSymptoms.remove(sessionId);

        return bestMatch;
    }
}
