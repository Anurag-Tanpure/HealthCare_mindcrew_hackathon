
Arogya Mitra – Backend API Testing Guide

Step 1 – Start Your Backend
Run your Spring Boot application (default port 8080).

Base URL:
http://localhost:8080/api

Step 2 – Generate a Session ID
Each user flow requires a unique sessionId.
You can use any string for testing purposes.

Example:
sessionId = test123

Step 3 – Test APIs

API 1 – GET /firstSymptom
URL: http://localhost:8080/api/firstSymptom
Method: GET

Response Example:
{
  "question": "What are you suffering from? (Fever, Pain, Other)"
}
✅ This is your first question.

API 2 – POST /secondSymptom
URL: http://localhost:8080/api/secondSymptom
Method: POST
Headers: Content-Type: application/json
Body (JSON):
{
  "sessionId": "test123",
  "answer": "Fever"
}

Response Example:
{
  "question": "Do you also have cough? (Yes/No)"
}

API 3 – POST /thirdSymptom
URL: http://localhost:8080/api/thirdSymptom
Method: POST
Headers: Content-Type: application/json
Body (JSON):
{
  "sessionId": "test123",
  "answer": "Yes"
}

Response Example:
{
  "question": "How long have you been experiencing these symptoms?"
}

API 4 – POST /finalSuggestion
URL: http://localhost:8080/api/finalSuggestion
Method: POST
Headers: Content-Type: application/json
Body (JSON):
{
  "sessionId": "test123",
  "answer": "2 days"
}

Response Example:
{
  "symptoms": ["Fever", "Yes", "2 days"],
  "disease": "Possible Flu",
  "risk": "Moderate",
  "suggestion": "Rest, hydrate, and see a doctor if symptoms persist."
}

Step 4 – Testing Tools

Postman
- Most convenient for testing POST requests.
- Set URL, method, headers, and JSON body for each API.

curl (Command Line)
Example for API 2:
curl -X POST http://localhost:8080/api/secondSymptom \-H "Content-Type: application/json" \-d '{"sessionId":"test123","answer":"Fever"}'

Browser
- You can only test GET /firstSymptom by visiting:
http://localhost:8080/api/firstSymptom
