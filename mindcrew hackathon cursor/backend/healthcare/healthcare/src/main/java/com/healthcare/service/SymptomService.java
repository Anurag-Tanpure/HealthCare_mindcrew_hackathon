package com.healthcare.service;

import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class SymptomService {

    public Map<String, String> getNextQuestionOrSuggestion(List<String> answers) {
        Map<String, String> response = new HashMap<>();

        if(answers.size() == 0) {
            response.put("question", "What are you suffering from? (Fever, Pain, Other)");
        } else if(answers.size() == 1) {
            String first = answers.get(0);
            if(first.equalsIgnoreCase("Fever")) {
                response.put("question", "Do you also have cough? (Yes/No)");
            } else if(first.equalsIgnoreCase("Pain")) {
                response.put("question", "Where is the pain? (Head, Chest, Other)");
            } else {
                response.put("question", "Please specify other symptoms");
            }
        } else if(answers.size() == 2) {
            response.put("question", "How long have you been experiencing these symptoms?");
        } else if(answers.size() == 3) {
            response.put("disease", "Possible Flu");
            response.put("risk", "Moderate");
            response.put("suggestion", "Rest, hydrate, and see a doctor if symptoms persist.");
        }

        return response;
    }
}